import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// AI message limits. With Upstash Redis configured the counts are shared by every server instance;
// without it (local dev) they fall back to per-process memory.
const num = (v: string | undefined, d: number) => (Number(v) > 0 ? Number(v) : d);
const LIMITS = {
  perMinuteIp: num(process.env.MINUTE_MESSAGES_PER_IP, 5),
  dailyIp: num(process.env.DAILY_MESSAGES_PER_IP, 20),
  dailyWallet: num(process.env.DAILY_FREE_MESSAGES, 25),
  dailyGlobal: num(process.env.DAILY_MESSAGES_GLOBAL, 200),
};

export type Quota = { ok: true; remaining: number } | { ok: false; message: string };

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

// Daily windows are fixed so they reset at 00:00 UTC; the burst window slides.
const make = (limiter: ReturnType<typeof Ratelimit.fixedWindow>, prefix: string) =>
  redis ? new Ratelimit({ redis, limiter, prefix: `ciniki:${prefix}` }) : null;
const limiters = {
  burst: make(Ratelimit.slidingWindow(LIMITS.perMinuteIp, "1 m"), "ip-min"),
  ip: make(Ratelimit.fixedWindow(LIMITS.dailyIp, "1 d"), "ip-day"),
  wallet: make(Ratelimit.fixedWindow(LIMITS.dailyWallet, "1 d"), "wallet-day"),
  global: make(Ratelimit.fixedWindow(LIMITS.dailyGlobal, "1 d"), "global-day"),
};

const DAILY_RESET = "It resets at 00:00 UTC.";

export async function consume(wallet: string, ip: string): Promise<Quota> {
  if (!redis) return consumeMemory(wallet);
  try {
    return await consumeRedis(wallet, ip);
  } catch (e) {
    // If Redis is unreachable, keep limiting with this instance's memory rather than letting everything through.
    console.error("rate limit store unavailable", e);
    return consumeMemory(wallet);
  }
}

async function consumeRedis(wallet: string, ip: string): Promise<Quota> {
  // Checked in order and stopped at the first refusal, so a refused request uses up as little as possible.
  const burst = await limiters.burst!.limit(ip);
  if (!burst.success) return { ok: false, message: "You're sending messages too fast. Wait a minute and try again." };
  const byIp = await limiters.ip!.limit(ip);
  if (!byIp.success) return { ok: false, message: `Daily limit reached (${LIMITS.dailyIp} messages). ${DAILY_RESET}` };
  const byWallet = await limiters.wallet!.limit(wallet);
  if (!byWallet.success) return { ok: false, message: `Daily limit reached for this wallet (${LIMITS.dailyWallet} messages). ${DAILY_RESET}` };
  const global = await limiters.global!.limit("all");
  if (!global.success) return { ok: false, message: `${process.env.NEXT_PUBLIC_APP_NAME || "Ciniki"} has reached its message limit for today. ${DAILY_RESET}` };
  return { ok: true, remaining: Math.min(byIp.remaining, byWallet.remaining) };
}

const store = new Map<string, number>();
function consumeMemory(wallet: string): Quota {
  const day = new Date().toISOString().slice(0, 10);
  const key = `${day}:${wallet}`;
  const used = store.get(key) ?? 0;
  if (used >= LIMITS.dailyWallet) return { ok: false, message: `Daily limit reached (${LIMITS.dailyWallet} messages). ${DAILY_RESET}` };
  store.set(key, used + 1);
  if (store.size > 5000) for (const k of store.keys()) if (!k.startsWith(day)) store.delete(k);
  return { ok: true, remaining: LIMITS.dailyWallet - used - 1 };
}
