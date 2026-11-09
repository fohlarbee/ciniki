import { PublicKey } from "@solana/web3.js";
import { runAgent } from "@/lib/agent";
import { consume } from "@/lib/limits";
import { recordEvent } from "@/lib/stats";
import type { ChatEvent, HistoryMsg } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: Request) {
  let body: { wallet?: string; messages?: HistoryMsg[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const { messages } = body;
  // No wallet means a guest: the agent answers questions but can't read balances or prepare transactions.
  const wallet = body.wallet || null;
  if (wallet) {
    try {
      new PublicKey(wallet);
    } catch {
      return new Response("That wallet address isn't valid", { status: 400 });
    }
  }
  if (!process.env.ANTHROPIC_API_KEY) return new Response("ANTHROPIC_API_KEY is not set on the server", { status: 500 });

  const history = (messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-24)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }));
  while (history.length && history[0].role !== "user") history.shift();
  if (!history.length || history[history.length - 1].role !== "user") return new Response("Nothing to answer", { status: 400 });

  // Vercel sets x-forwarded-for to the real client address; the first entry is the client.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  // A long-lived device id, so the daily allowance also follows the browser, not only the IP and wallet.
  const cookieId = /(?:^|;\s*)cid=([A-Za-z0-9-]{20,64})/.exec(req.headers.get("cookie") ?? "")?.[1];
  const device = cookieId ?? crypto.randomUUID();
  // A guest's allowance is keyed by their device in place of a wallet; IP and device still apply.
  const quota = await consume({ wallet: wallet ?? `guest:${device}`, ip, device });
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (e: ChatEvent) => {
        if (e.type === "action") void recordEvent("ticket");
        controller.enqueue(enc.encode(`data: ${JSON.stringify(e)}\n\n`));
      };
      if (!quota.ok) {
        send({ type: "error", message: quota.message });
        send({ type: "done" });
        controller.close();
        return;
      }
      send({ type: "limit", remaining: quota.remaining });
      void recordEvent(wallet ? "message_wallet" : "message_guest");
      try {
        await runAgent({ wallet, history, send, signal: req.signal });
      } catch (e) {
        send({ type: "error", message: e instanceof Error ? e.message : "Something went wrong" });
      }
      send({ type: "done" });
      controller.close();
    },
  });
  const headers = new Headers({ "Content-Type": "text/event-stream", "Cache-Control": "no-store, no-transform", Connection: "keep-alive" });
  if (!cookieId) {
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    headers.append("Set-Cookie", `cid=${device}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`);
  }
  return new Response(stream, { headers });
}
