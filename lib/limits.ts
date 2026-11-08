import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// AI message limits. Each person gets one daily allowance, counted three ways at once:
// by IP address, by wallet and by a device cookie. A message is allowed only while all three
// are under the limit, so switching wallets or clearing cookies doesn't buy more messages.
// Counts live in Upstash Redis, so they survive restarts and are shared by every server instance.
const num = (v: string | undefined, d: number) => (Number(v) > 0 ? Number(v) : d);
const DAILY = num(process.env.DAILY_FREE_MESSAGES, 20);
const LIMITS = {
  perMinute: num(process.env.MINUTE_MESSAGES_PER_IP, 5),
  daily: DAILY,
  dailyGlobal: num(process.env.DAILY_MESSAGES_GLOBAL, 200),
};

export type Quota = { ok: true; remaining: number } | { ok: false; message: string };
export type Who = { wallet: string; ip: string; device: string };

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;
const isProd = process.env.NODE_ENV === "production";
// Keep local development counts apart from production's.
const ns = process.env.VERCEL_ENV || (isProd ? "production" : "development");

// Daily windows are fixed so they reset at 00:00 UTC; the burst window slides.
const make = (limiter: ReturnType<typeof Ratelimit.fixedWindow>, name: string) =>
  redis ? new Ratelimit({ redis, limiter, prefix: `ciniki:${ns}:${name}` }) : null;
const limiters = {
  burst: make(Ratelimit.slidingWindow(LIMITS.perMinute, "1 m"), "min"),
  ip: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "ip"),
  wallet: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "wallet"),
  device: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "device"),
  global: make(Ratelimit.fixedWindow(LIMITS.dailyGlobal, "1 d"), "global"),
};

const DAILY_RESET = "It resets at 00:00 UTC.";
const DAILY_DONE = `You've used today's ${LIMITS.daily} free messages. ${DAILY_RESET}`;

export async function consume(who: Who): Promise<Quota> {
  if (!redis) {
    // Production must never fall back to per-process memory: a restart would hand out fresh allowances.
    if (isProd) return { ok: false, message: "Chat is temporarily unavailable. Please try again shortly." };
    return consumeMemory(who);
  }
  try {
    return await consumeRedis(who);
  } catch (e) {
    console.error("rate limit store unavailable", e);
    if (isProd) return { ok: false, message: "Chat is temporarily unavailable. Please try again shortly." };
    return consumeMemory(who);
  }
}

async function consumeRedis({ wallet, ip, device }: Who): Promise<Quota> {
  const l = limiters as { [K in keyof typeof limiters]: Ratelimit };
  // Check every daily counter first, and only spend a message when all of them still have room.
  const [byIp, byWallet, byDevice, global] = await Promise.all([
    l.ip.getRemaining(ip),
    l.wallet.getRemaining(wallet),
    l.device.getRemaining(device),
    l.global.getRemaining("all"),
  ]);
  if (global.remaining <= 0) return { ok: false, message: `${process.env.NEXT_PUBLIC_APP_NAME || "Ciniki"} has reached its message limit for today. ${DAILY_RESET}` };
  const left = Math.min(byIp.remaining, byWallet.remaining, byDevice.remaining);
  if (left <= 0) return { ok: false, message: DAILY_DONE };
  const burst = await l.burst.limit(ip);
  if (!burst.success) return { ok: false, message: "You're sending messages too fast. Wait a minute and try again." };
  await Promise.all([l.ip.limit(ip), l.wallet.limit(wallet), l.device.limit(device), l.global.limit("all")]);
  return { ok: true, remaining: left - 1 };
}

// Local development without Redis only. Resets when the dev server restarts.
const store = new Map<string, number>();
function consumeMemory({ wallet, ip, device }: Who): Quota {
  const day = new Date().toISOString().slice(0, 10);
  const keys = [`${day}:ip:${ip}`, `${day}:wallet:${wallet}`, `${day}:device:${device}`];
  const used = Math.max(...keys.map((k) => store.get(k) ?? 0));
  if (used >= LIMITS.daily) return { ok: false, message: DAILY_DONE };
  for (const k of keys) store.set(k, (store.get(k) ?? 0) + 1);
  if (store.size > 5000) for (const k of store.keys()) if (!k.startsWith(day)) store.delete(k);
  return { ok: true, remaining: LIMITS.daily - used - 1 };
}
