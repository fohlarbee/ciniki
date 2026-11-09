import { CLIENT_EVENTS, recordEvent, type ClientEvent } from "@/lib/stats";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let e: unknown;
  try {
    e = (await req.json())?.e;
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!CLIENT_EVENTS.includes(e as ClientEvent)) return new Response(null, { status: 400 });
  await recordEvent(e as ClientEvent);
  return new Response(null, { status: 204 });
}
