import { NextResponse, type NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Guards the API routes, which spend our AI, RPC and Jupiter quota.
// 1. Browsers on other websites can't use them: a cross-site Origin is refused.
// 2. Every caller, browser or script, is rate limited per IP.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ns = process.env.VERCEL_ENV || (process.env.NODE_ENV === "production" ? "production" : "development");
const limiter =
  url && token
    ? new Ratelimit({ redis: new Redis({ url, token }), limiter: Ratelimit.slidingWindow(120, "1 m"), prefix: `ciniki:${ns}:api`, ephemeralCache: new Map() })
    : null;

export async function middleware(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === req.headers.get("host");
    } catch {}
    if (!sameSite) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Chat counts messages itself (lib/limits.ts); everything else shares this per-IP request limit.
  if (limiter && !req.nextUrl.pathname.startsWith("/api/chat")) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
    try {
      const { success } = await limiter.limit(ip);
      if (!success) return NextResponse.json({ error: "Too many requests. Slow down and try again in a minute." }, { status: 429 });
    } catch (e) {
      console.error("api rate limit store unavailable", e);
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ["/api/:path*"] };
