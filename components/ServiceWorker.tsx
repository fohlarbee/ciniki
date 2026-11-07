"use client";

import { useEffect } from "react";

/** Registers the service worker that makes the app installable. Skipped in development to avoid stale reloads. */
export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((e) => console.error("[sw] registration failed", e));
  }, []);
  return null;
}
