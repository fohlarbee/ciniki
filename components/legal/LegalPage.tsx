import Link from "next/link";
import type { ReactNode } from "react";
import Nav from "@/components/landing/Nav";
import { APP_NAME } from "@/components/brand";
import { LEGAL } from "./company";
import "@/styles/landing.css";

export default function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="landing">
      <Nav name={APP_NAME} />
      <main className="legal wrap">
        <h1>{title}</h1>
        <p className="legal-meta">Last updated {LEGAL.updated}</p>
        <div className="legal-intro">{intro}</div>
        {children}
      </main>
      <footer className="legal-foot wrap">
        <span>
          © {LEGAL.year} {LEGAL.company}
        </span>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
        </nav>
      </footer>
    </div>
  );
}
