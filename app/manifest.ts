import type { MetadataRoute } from "next";
import { APP_NAME } from "@/components/brand";

// Makes the app installable from the browser ("Install app" / "Add to Home Screen").
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${APP_NAME}: AI agent for Solana DeFi`,
    short_name: APP_NAME,
    description: "Swap, earn, borrow, stake and automate on Solana by asking. You approve every transaction in your own wallet.",
    id: "/app",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#F4F6F3",
    theme_color: "#F4F6F3",
    categories: ["finance"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
