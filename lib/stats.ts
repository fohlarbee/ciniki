import { ns, redis } from "./redis";

// Anonymous usage counters: how many times each step happened per day (UTC). No identifiers are stored.
// Read them with `node --env-file=.env.local scripts/stats.mjs`.
export const CLIENT_EVENTS = ["visit", "app_open", "wallet_connected", "first_message", "signed", "share"] as const;
export type ClientEvent = (typeof CLIENT_EVENTS)[number];
type ServerEvent = "message_guest" | "message_wallet" | "ticket";

export async function recordEvent(event: ClientEvent | ServerEvent) {
  if (!redis) return;
  const key = `ciniki:${ns}:stats:${new Date().toISOString().slice(0, 10)}`;
  try {
    await redis.pipeline().hincrby(key, event, 1).expire(key, 60 * 60 * 24 * 400).exec();
  } catch (e) {
    console.error("stats store unavailable", e);
  }
}
