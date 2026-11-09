import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { APP_NAME } from "@/components/brand";
import ServiceWorker from "@/components/ServiceWorker";
import { Analytics } from "@vercel/analytics/next";
import { LEGAL } from "@/components/legal/company";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

const name = APP_NAME;

export const metadata: Metadata = {
  metadataBase: new URL(LEGAL.site),
  title: `${name}: your AI agent for Solana DeFi`,
  description: "An AI agent for Solana DeFi. Swap, earn, borrow, stake and automate by asking, then approve every transaction in your own wallet.",
  applicationName: name,
  appleWebApp: { capable: true, title: name, statusBarStyle: "default" },
  // Search engines pick the site icon from these; Google needs a square PNG or ICO that's a multiple of 48px.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};
export const viewport: Viewport = { themeColor: "#F4F6F3", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        {children}
        <ServiceWorker />
        <Analytics />
      </body>
    </html>
  );
}
