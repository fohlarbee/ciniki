"use client";

import { useEffect } from "react";
import { trackOnce } from "@/lib/track";
import type { ClientEvent } from "@/lib/stats";

export default function TrackVisit({ event }: { event: ClientEvent }) {
  useEffect(() => trackOnce(event), [event]);
  return null;
}
