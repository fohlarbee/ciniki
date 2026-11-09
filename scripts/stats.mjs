// Prints Ciniki's daily usage funnel from the anonymous counters in Upstash Redis.
// Usage: node --env-file=.env.local scripts/stats.mjs [days] [namespace]
const days = Number(process.argv[2]) || 14;
const ns = process.argv[3] || "production";
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
if (!url || !token) {
  console.error("Set KV_REST_API_URL and KV_REST_API_TOKEN (for example with --env-file=.env.local).");
  process.exit(1);
}

const cols = ["visit", "app_open", "wallet_connected", "first_message", "message_guest", "message_wallet", "ticket", "signed", "share"];
const dates = Array.from({ length: days }, (_, i) => new Date(Date.now() - i * 864e5).toISOString().slice(0, 10)).reverse();
const res = await fetch(`${url}/pipeline`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify(dates.map((d) => ["HGETALL", `ciniki:${ns}:stats:${d}`])),
});
const out = await res.json();
const rows = dates.map((d, i) => {
  const flat = out[i]?.result ?? [];
  const h = {};
  for (let j = 0; j < flat.length; j += 2) h[flat[j]] = Number(flat[j + 1]);
  return { date: d, ...Object.fromEntries(cols.map((c) => [c, h[c] ?? 0])) };
});
const total = { date: "total", ...Object.fromEntries(cols.map((c) => [c, rows.reduce((s, r) => s + r[c], 0)])) };
console.table([...rows, total]);
