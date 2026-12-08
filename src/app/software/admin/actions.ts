"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  passwordMatches,
  sessionToken,
} from "@/lib/admin-auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const ADMIN_PATH = "/software/admin";

export async function loginAction(formData: FormData) {
  const ip = clientIp(await headers());
  const limited = rateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000);
  if (!limited.allowed) redirect(`${ADMIN_PATH}?error=rate`);

  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) redirect(`${ADMIN_PATH}?error=password`);

  (await cookies()).set(ADMIN_COOKIE, sessionToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: ADMIN_PATH,
    maxAge: 60 * 60 * 8,
  });
  redirect(ADMIN_PATH);
}

export async function logoutAction() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: ADMIN_PATH });
  redirect(ADMIN_PATH);
}
