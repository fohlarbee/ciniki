import Nav from "@/components/landing/Nav";
import HeroPrompt from "@/components/landing/HeroPrompt";
import Ticket from "@/components/Ticket";
import AskList from "@/components/landing/AskList";
import TicketAnatomy from "@/components/landing/TicketAnatomy";
import LaunchLink from "@/components/ui/LaunchLink";
import Support, { SupportCopy } from "@/components/landing/Support";
import { APP_NAME } from "@/components/brand";
import "@/styles/landing.css";
import "@/styles/motion.css";
import Motion from "@/components/landing/Motion";
import PromptMarquee from "@/components/landing/PromptMarquee";
import ComingSoon from "@/components/landing/ComingSoon";
import TrackVisit from "@/components/TrackVisit";
import { LEGAL } from "@/components/legal/company";

const name = APP_NAME;

const FAQ = [
  { q: `Does ${name} ever hold my funds?`, a: `No. ${name} prepares transactions and shows them as tickets. You sign each one in your own wallet, and the server never sees your private key.` },
  { q: "Do I need a wallet to try it?", a: `No. Ask about prices, token safety or yields without connecting anything. You only need a Solana wallet to see your balances or approve a transaction.` },
  { q: "Which wallets work?", a: "Most Solana wallets. On a computer, any browser extension that supports the Solana Wallet Standard connects, including Phantom, Solflare, Jupiter, Backpack, OKX, Bitget and Coinbase Wallet. On a phone, open the app inside your wallet's built-in browser, or connect with Mobile Wallet Adapter on Android." },
  { q: "What if I change my mind?", a: "Dismiss the ticket and nothing is sent. Recurring buys and price orders can be cancelled from the Orders tab, and escrowed funds come back to you." },
  { q: "Why do some tickets expire?", a: "Swap prices move. A quote is only good for about a minute, so an expired ticket asks you to request a fresh one instead of letting you sign an old price." },
  { q: "Does it cost anything?", a: "Asking is free up to a daily message limit. Transactions you approve pay normal Solana network fees, plus any fee shown on the ticket." },
  { q: "Is this financial advice?", a: `No. ${name} explains options and prepares transactions. Every decision is yours. Start with small amounts.` },
];

// Tells search engines the site's name and logo, so results show "Ciniki" with its icon.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name, alternateName: "useciniki.com", url: `${LEGAL.site}/` },
    { "@type": "Organization", name, url: `${LEGAL.site}/`, logo: `${LEGAL.site}/icons/icon-512.png`, email: LEGAL.contact, legalName: LEGAL.company },
    {
      "@type": "SoftwareApplication",
      name,
      url: `${LEGAL.site}/app`,
      description: `${name} is an AI agent for Solana DeFi. Ask for a swap, stake, loan or recurring buy in plain words, read the ticket it prepares, and approve it in your own wallet. No wallet is needed to ask questions.`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: LEGAL.company },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Landing() {
  return (
    <div className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      <TrackVisit event="visit" />
      <Nav name={name} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title" aria-label="Say what you want. Sign what you see.">
              <span>
                <span className="w" style={{ ["--i" as any]: 0 }}>Say</span> <span className="w" style={{ ["--i" as any]: 1 }}>what</span> <span className="w" style={{ ["--i" as any]: 2 }}>you</span> <span className="w" style={{ ["--i" as any]: 3 }}>want.</span>
              </span>
              <span>
                <span className="w" style={{ ["--i" as any]: 4 }}>Sign</span> <span className="w" style={{ ["--i" as any]: 5 }}>what</span> <span className="w" style={{ ["--i" as any]: 6 }}>you</span> <span className="w" style={{ ["--i" as any]: 7 }}>see.</span>
              </span>
            </h1>
            <p className="hero-sub">
              {name} is an AI agent for Solana DeFi. Ask for a swap, a stake, a loan or a recurring buy, and it does the legwork: finds the best route, checks the token and simulates the trade. You get a ticket you can read, and nothing moves until you approve it in your own wallet.
            </p>
            <HeroPrompt />
            <p className="hero-live">
              <span className="live-dot" aria-hidden="true" />
              Live on Solana mainnet
            </p>
            <p className="hero-note">No wallet needed to ask. Connect Phantom, Solflare, Jupiter, Backpack or another Solana wallet when you want to act. {name} never holds your keys.</p>
            <p className="hero-support">
              {name} is free and open source. <a href="#support">Help fund the project</a>
            </p>
          </div>

          <div className="hero-demo" aria-label="Example ticket">
            <p className="typed-ask">
              <span>Swap 1 SOL to USDC</span>
            </p>
            <div className="slot" aria-hidden="true" />
            <div className="slot-window">
              <Ticket
                kind="Swap"
                title="1 SOL for about 101.6 USDC"
                number="0412"
                lines={[
                  { k: "You pay", v: "1 SOL" },
                  { k: "You receive", v: "≈ 101.6 USDC" },
                  { k: "Route", v: "Jupiter" },
                  { k: "Max slippage", v: "0.5%" },
                ]}
                checks={[
                  { tone: "ok", text: "Simulation passed" },
                  { tone: "ok", text: "USDC is a verified token" },
                ]}
                expiryLabel="0:58"
                printing
                className="hero-ticket"
                footer={
                  <>
                    <span className="btn btn-signal btn-lg" aria-hidden="true">
                      Approve in wallet
                    </span>
                    <span className="btn btn-ghost btn-lg" aria-hidden="true">
                      Dismiss
                    </span>
                  </>
                }
              />
            </div>
            <p className="demo-caption">Example ticket. Prices are live when you ask.</p>
          </div>
        </div>
      </section>

      <PromptMarquee />

      <section className="section" id="ask">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2>Ask for it in plain words</h2>
            <p>Trades, deposits, loans, staking, recurring buys and token checks. Pick a request to see the ticket it produces.</p>
          </div>
          <AskList />
        </div>
      </section>

      <section className="section section-sheet" id="ticket">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2>Every ticket shows what you are signing</h2>
            <p>The ticket is the whole point. Read it, and approve only if it matches what you asked for.</p>
          </div>
          <TicketAnatomy />
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap how">
          <h2 data-reveal>How it works</h2>
          <ol className="how-steps" data-reveal data-stagger>
            <li>
              <h3>Ask</h3>
              <p>Type what you want, the way you would say it.</p>
            </li>
            <li>
              <h3>Read the ticket</h3>
              <p>{name} finds the route, simulates it and lists every number that matters.</p>
            </li>
            <li>
              <h3>Approve in your wallet</h3>
              <p>Your wallet signs. Nothing moves until you approve, and you can dismiss any ticket.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section-sheet" id="soon">
        <div className="wrap">
          <ComingSoon />
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap faq-wrap">
          <h2 data-reveal>Questions</h2>
          <div className="faq" data-reveal data-stagger>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sheet" id="support">
        <div className="wrap support">
          <div data-reveal>
            <SupportCopy />
          </div>
          <div data-reveal="tilt">
            <Support />
          </div>
        </div>
      </section>

      <footer className="l-foot">
        <div className="wrap">
          <div className="foot-cta" data-reveal>
            <h2>Start with a small trade.</h2>
            <LaunchLink className="btn btn-primary btn-lg">Open {name}</LaunchLink>
          </div>
          <div className="foot-meta">
            <p>
              {name} is Hausa for trade. Prices and routes come from Jupiter, yields from DefiLlama and token data from DexScreener. Not financial advice. DeFi carries risk, including loss of funds.
            </p>
            <nav aria-label="Footer">
              <a href="#ask">What you can ask</a>
              <a href="#ticket">Security</a>
              <a href="#faq">FAQ</a>
              <a href="#support">Donate</a>
              <a href="mailto:hello@useciniki.com">Contact</a>
              {/* Hidden for now: <a href="https://github.com/fohlarbee/ciniki">GitHub</a> */}
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </nav>
          </div>
        </div>
      </footer>
      <Motion />
    </div>
  );
}
