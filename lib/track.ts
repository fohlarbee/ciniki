import type { ClientEvent } from "./stats";

// Counts one anonymous usage event. Never throws and never blocks the UI.
export function track(e: ClientEvent) {
  try {
    const body = JSON.stringify({ e });
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    /* tracking is best effort */
  }
}

// Counts an event at most once per browser tab session.
export function trackOnce(e: ClientEvent) {
  try {
    if (sessionStorage.getItem(`t:${e}`)) return;
    sessionStorage.setItem(`t:${e}`, "1");
  } catch {
    /* storage unavailable: count anyway */
  }
  track(e);
}
