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
  icons: { icon: "/icon.svg", apple: "/icons/apple-touch-icon.png" },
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
