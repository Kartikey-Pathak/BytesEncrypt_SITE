import { NextResponse } from "next/server";
import { findAdminByUsername } from "@/lib/db";
import {
  getAdminCookieOptions,
  signAdminToken,
  verifyCsrf,
  verifyPassword,
} from "@/lib/auth";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  getClientIp,
  recordFailedLogin,
} from "@/lib/rateLimit";

export async function POST(request) {
  try {
    const csrf = verifyCsrf(request);
    if (!csrf.ok) {
      return NextResponse.json({ error: csrf.error }, { status: 403 });
    }

    const ip = getClientIp(request);
    const rate = checkLoginRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many login attempts. Please try again in ${rate.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    const username =
      typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const admin = await findAdminByUsername(username);
    const isValid = admin
      ? await verifyPassword(password, String(admin.passwordHash))
      : false;

    if (!isValid) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    clearLoginRateLimit(ip);

    const token = await signAdminToken({
      id: Number(admin.id),
      username: String(admin.username),
      role: String(admin.role),
    });

    const response = NextResponse.json(
      {
        authenticated: true,
        admin: {
          id: Number(admin.id),
          username: String(admin.username),
          role: String(admin.role),
        },
      },
      { status: 200 }
    );

    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
