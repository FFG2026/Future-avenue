import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { consentText } from "@/lib/software-data";
import type { InterestInput } from "@/lib/interest-validation";

export type InterestRow = {
  id: string;
  created_at: string;
  name: string;
  business_name: string;
  trade: string;
  email: string;
  phone: string | null;
  tools: string[];
  price_band: string;
  consent: boolean;
  consent_text: string;
  ip_hash: string | null;
};

const TABLE = "software_interest";
const DEV_FILE = path.join(process.cwd(), ".data", "software-interest.json");

function supabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) return { url, key };
  return null;
}

export function storageStatus(): "supabase" | "dev-file" | "unconfigured" {
  if (supabaseConfig()) return "supabase";
  if (process.env.NODE_ENV !== "production") return "dev-file";
  return "unconfigured";
}

export function hashIp(ip: string): string {
  const salt = process.env.INTEREST_HASH_SALT ?? "future-avenue-software";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

async function supabaseFetch(
  cfg: { url: string; key: string },
  pathAndQuery: string,
  init: RequestInit = {}
) {
  const res = await fetch(`${cfg.url}/rest/v1/${pathAndQuery}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: cfg.key,
      Authorization: `Bearer ${cfg.key}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase ${res.status}: ${detail.slice(0, 300)}`);
  }
  return res;
}

async function readDevFile(): Promise<InterestRow[]> {
  try {
    return JSON.parse(await fs.readFile(DEV_FILE, "utf8")) as InterestRow[];
  } catch {
    return [];
  }
}

export async function saveInterest(
  input: InterestInput,
  ipHash: string | null
): Promise<void> {
  const row: InterestRow = {
    id: randomUUID(),
    created_at: new Date().toISOString(),
    name: input.name,
    business_name: input.businessName,
    trade: input.trade,
    email: input.email,
    phone: input.phone,
    tools: input.tools,
    price_band: input.priceBand,
    consent: true,
    consent_text: consentText,
    ip_hash: ipHash,
  };

  const cfg = supabaseConfig();
  if (cfg) {
    await supabaseFetch(cfg, TABLE, {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Interest storage is not configured.");
  }
  const rows = await readDevFile();
  rows.push(row);
  await fs.mkdir(path.dirname(DEV_FILE), { recursive: true });
  await fs.writeFile(DEV_FILE, JSON.stringify(rows, null, 2));
}

export async function countRecentByIpHash(
  ipHash: string,
  sinceMs: number
): Promise<number> {
  const since = new Date(Date.now() - sinceMs).toISOString();
  const cfg = supabaseConfig();
  if (cfg) {
    const res = await supabaseFetch(
      cfg,
      `${TABLE}?select=id&ip_hash=eq.${encodeURIComponent(ipHash)}&created_at=gte.${encodeURIComponent(since)}&limit=50`
    );
    const rows = (await res.json()) as unknown[];
    return rows.length;
  }
  const rows = await readDevFile();
  return rows.filter((r) => r.ip_hash === ipHash && r.created_at >= since)
    .length;
}

export async function listInterest(limit = 2000): Promise<InterestRow[]> {
  const cfg = supabaseConfig();
  if (cfg) {
    const res = await supabaseFetch(
      cfg,
      `${TABLE}?select=*&order=created_at.desc&limit=${limit}`
    );
    return (await res.json()) as InterestRow[];
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Interest storage is not configured.");
  }
  const rows = await readDevFile();
  return rows.sort((a, b) => b.created_at.localeCompare(a.created_at));
}
