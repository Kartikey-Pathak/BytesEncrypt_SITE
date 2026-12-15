const globalForRateLimit = globalThis;

if (!globalForRateLimit.__loginRateLimits) {
  globalForRateLimit.__loginRateLimits = new Map();
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

export function checkLoginRateLimit(ip) {
  const store = globalForRateLimit.__loginRateLimits;
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }

  if (entry.count >= MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.ceil(
      (entry.windowStart + WINDOW_MS - now) / 1000
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, retryAfterSeconds),
    };
  }

  return {
    allowed: true,
    remaining: MAX_ATTEMPTS - entry.count,
  };
}

export function recordFailedLogin(ip) {
  const store = globalForRateLimit.__loginRateLimits;
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    store.set(ip, { count: 1, windowStart: now });
  } else {
    entry.count += 1;
    store.set(ip, entry);
  }
}

export function clearLoginRateLimit(ip) {
  globalForRateLimit.__loginRateLimits.delete(ip);
}
