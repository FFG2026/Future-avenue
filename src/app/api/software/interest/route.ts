import { NextResponse } from "next/server";
import { validateInterest } from "@/lib/interest-validation";
import {
  countRecentByIpHash,
  hashIp,
  saveInterest,
} from "@/lib/interest-store";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_000;
const MEMORY_LIMIT = 5;
const MEMORY_WINDOW_MS = 10 * 60 * 1000;
const DB_LIMIT = 10;
const DB_WINDOW_MS = 60 * 60 * 1000;

function json(body: Record<string, unknown>, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json({ ok: false, error: "Forbidden." }, 403);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const result = validateInterest(body);
  if (!result.ok) {
    return json({ ok: false, errors: result.errors }, 400);
  }

  const ip = clientIp(request.headers);
  const limited = rateLimit(`interest:${ip}`, MEMORY_LIMIT, MEMORY_WINDOW_MS);
  if (!limited.allowed) {
    return json(
      { ok: false, error: "Too many submissions. Please try again later." },
      429,
      { "Retry-After": String(limited.retryAfterSeconds) }
    );
  }

  // Bots fill the hidden field; pretend it worked and store nothing.
  if (result.honeypot) {
    return json({ ok: true });
  }

  try {
    const ipHash = hashIp(ip);
    const recent = await countRecentByIpHash(ipHash, DB_WINDOW_MS);
    if (recent >= DB_LIMIT) {
      return json(
        { ok: false, error: "Too many submissions. Please try again later." },
        429,
        { "Retry-After": "3600" }
      );
    }
    await saveInterest(result.value, ipHash);
  } catch (error) {
    console.error("software interest save failed", error);
    return json(
      {
        ok: false,
        error:
          "Sorry, we couldn't save that just now. Please try again, or email us instead.",
      },
      503
    );
  }

  return json({ ok: true });
}
