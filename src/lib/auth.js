import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";
import { findAdminById } from "./db";

export const ADMIN_COOKIE_NAME = "be_admin_token";
const JWT_ISSUER = "bytesencrypt-admin";
const SESSION_DURATION_SECONDS = 60 * 60 * 8; // 8 hours

const globalForAuth = globalThis;

function getJwtSecretBytes() {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return new TextEncoder().encode(envSecret);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "JWT_SECRET environment variable must be set (at least 16 characters) in production."
    );
  }

  // Development-only ephemeral secret so local dev works out of the box without hardcoding credentials
  if (!globalForAuth.__devJwtSecret) {
    globalForAuth.__devJwtSecret = crypto.randomBytes(32).toString("hex");
  }
  return new TextEncoder().encode(globalForAuth.__devJwtSecret);
}

export async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, 12);
}

export async function verifyPassword(plainPassword, passwordHash) {
  if (!plainPassword || !passwordHash) return false;
  return bcrypt.compare(plainPassword, passwordHash);
}

export async function signAdminToken(admin) {
  const secret = getJwtSecretBytes();
  return new SignJWT({
    username: admin.username,
    role: admin.role || "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(admin.id))
    .setIssuer(JWT_ISSUER)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(secret);
}

export async function verifyAdminToken(token) {
  if (!token || typeof token !== "string") return null;
  try {
    const secret = getJwtSecretBytes();
    const { payload } = await jwtVerify(token, secret, {
      issuer: JWT_ISSUER,
    });
    if (!payload?.sub || !payload?.username) return null;
    return {
      id: Number(payload.sub),
      username: String(payload.username),
      role: String(payload.role || "admin"),
    };
  } catch {
    return null;
  }
}

export function getAdminCookieOptions(maxAge = SESSION_DURATION_SECONDS) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export async function getAdminSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;
    const payload = await verifyAdminToken(token);
    if (!payload) return null;

    const admin = await findAdminById(payload.id);
    if (!admin) return null;

    return {
      id: Number(admin.id),
      username: String(admin.username),
      role: String(admin.role),
    };
  } catch {
    return null;
  }
}

/**
 * Validates same-origin + custom header CSRF protection on state-changing requests.
 */
export function verifyCsrf(request) {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return { ok: true };
  }

  const xRequestedWith = request.headers.get("x-requested-with");
  if (xRequestedWith !== "XMLHttpRequest") {
    return { ok: false, error: "Missing CSRF protection header." };
  }

  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return { ok: false, error: "Cross-origin request rejected." };
      }
    } catch {
      return { ok: false, error: "Invalid Origin header." };
    }
  }

  return { ok: true };
}

export async function requireAdmin(request) {
  const csrf = verifyCsrf(request);
  if (!csrf.ok) {
    return {
      authorized: false,
      status: 403,
      error: csrf.error,
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const payload = await verifyAdminToken(token);

  if (!payload) {
    return {
      authorized: false,
      status: 401,
      error: "Unauthorized. Please log in.",
    };
  }

  const admin = await findAdminById(payload.id);
  if (!admin || admin.role !== "admin") {
    return {
      authorized: false,
      status: 401,
      error: "Unauthorized. Admin account not found.",
    };
  }

  return {
    authorized: true,
    admin: {
      id: Number(admin.id),
      username: String(admin.username),
      role: String(admin.role),
    },
  };
}
