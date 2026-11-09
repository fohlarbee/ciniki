import { Ratelimit } from "@upstash/ratelimit";
import { isProd, ns, redis } from "./redis";

// AI message limits. Each person gets one daily allowance, counted three ways at once:
// by IP address, by wallet and by a device cookie. A message is allowed only while all three
// are under the limit, so switching wallets or clearing cookies doesn't buy more messages.
// Counts live in Upstash Redis, so they survive restarts and are shared by every server instance.
const num = (v: string | undefined, d: number) => (Number(v) > 0 ? Number(v) : d);
const DAILY = num(process.env.DAILY_FREE_MESSAGES, 20);
const LIMITS = {
  perMinute: num(process.env.MINUTE_MESSAGES_PER_IP, 5),
  daily: DAILY,
  // Guests (no wallet connected) get a smaller allowance, keyed by device, inside the same IP and device limits.
  dailyGuest: Math.min(num(process.env.GUEST_DAILY_MESSAGES, 10), DAILY),
  dailyGlobal: num(process.env.DAILY_MESSAGES_GLOBAL, 200),
};

export type Quota = { ok: true; remaining: number } | { ok: false; message: string };
// wallet is null for a guest.
export type Who = { wallet: string | null; ip: string; device: string };

// Daily windows are fixed so they reset at 00:00 UTC; the burst window slides.
const make = (limiter: ReturnType<typeof Ratelimit.fixedWindow>, name: string) =>
  redis ? new Ratelimit({ redis, limiter, prefix: `ciniki:${ns}:${name}` }) : null;
const limiters = {
  burst: make(Ratelimit.slidingWindow(LIMITS.perMinute, "1 m"), "min"),
  ip: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "ip"),
  wallet: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "wallet"),
  guest: make(Ratelimit.fixedWindow(LIMITS.dailyGuest, "1 d"), "guest"),
  device: make(Ratelimit.fixedWindow(LIMITS.daily, "1 d"), "device"),
  global: make(Ratelimit.fixedWindow(LIMITS.dailyGlobal, "1 d"), "global"),
};

const DAILY_RESET = "It resets at 00:00 UTC.";
const DAILY_DONE = `You've used today's ${LIMITS.daily} free messages. ${DAILY_RESET}`;
const GUEST_DONE = `You've used today's ${LIMITS.dailyGuest} guest messages. Connect a wallet to keep going, or come back after 00:00 UTC.`;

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
  // A guest's own counter is keyed by device, in place of the wallet counter.
  const own = wallet ? { limiter: l.wallet, key: wallet } : { limiter: l.guest, key: device };
  // Check every daily counter first, and only spend a message when all of them still have room.
  const [byIp, byOwn, byDevice, global] = await Promise.all([
    l.ip.getRemaining(ip),
    own.limiter.getRemaining(own.key),
    l.device.getRemaining(device),
    l.global.getRemaining("all"),
  ]);
  if (global.remaining <= 0) return { ok: false, message: `${process.env.NEXT_PUBLIC_APP_NAME || "Ciniki"} has reached its message limit for today. ${DAILY_RESET}` };
  const left = Math.min(byIp.remaining, byOwn.remaining, byDevice.remaining);
  if (left <= 0) return { ok: false, message: !wallet && byOwn.remaining <= 0 ? GUEST_DONE : DAILY_DONE };
  const burst = await l.burst.limit(ip);
  if (!burst.success) return { ok: false, message: "You're sending messages too fast. Wait a minute and try again." };
  await Promise.all([l.ip.limit(ip), own.limiter.limit(own.key), l.device.limit(device), l.global.limit("all")]);
  return { ok: true, remaining: left - 1 };
}

// Local development without Redis only. Resets when the dev server restarts.
const store = new Map<string, number>();
function consumeMemory({ wallet, ip, device }: Who): Quota {
  const day = new Date().toISOString().slice(0, 10);
  const ownKey = wallet ? `${day}:wallet:${wallet}` : `${day}:guest:${device}`;
  const shared = [`${day}:ip:${ip}`, `${day}:device:${device}`];
  const own = store.get(ownKey) ?? 0;
  const used = Math.max(...shared.map((k) => store.get(k) ?? 0));
  const ownLimit = wallet ? LIMITS.daily : LIMITS.dailyGuest;
  if (own >= ownLimit) return { ok: false, message: wallet ? DAILY_DONE : GUEST_DONE };
  if (used >= LIMITS.daily) return { ok: false, message: DAILY_DONE };
  for (const k of [ownKey, ...shared]) store.set(k, (store.get(k) ?? 0) + 1);
  if (store.size > 5000) for (const k of store.keys()) if (!k.startsWith(day)) store.delete(k);
  return { ok: true, remaining: Math.min(ownLimit - own, LIMITS.daily - used) - 1 };
}
