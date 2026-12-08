import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "fa_software_admin";

export function adminConfigured(): boolean {
  return Boolean(process.env.SOFTWARE_ADMIN_PASSWORD);
}

export function sessionToken(password: string): string {
  return createHmac("sha256", password)
    .update("future-avenue-software-admin-v1")
    .digest("hex");
}

export function passwordMatches(candidate: string): boolean {
  const expected = process.env.SOFTWARE_ADMIN_PASSWORD;
  if (!expected) return false;
  const a = createHmac("sha256", "cmp").update(candidate).digest();
  const b = createHmac("sha256", "cmp").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  const password = process.env.SOFTWARE_ADMIN_PASSWORD;
  if (!password) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const expected = Buffer.from(sessionToken(password));
  const actual = Buffer.from(value);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
