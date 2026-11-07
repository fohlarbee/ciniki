import Link from "next/link";

const PROMPTS = [
  "Swap 0.5 SOL to USDC",
  "What is my wallet worth?",
  "Stake 2 SOL with JitoSOL",
  "Deposit 100 USDC to earn interest",
  "Buy $50 of SOL every week for 8 weeks",
  "Is JUP safe to buy?",
  "Borrow 50 USDC against my SOL",
  "Buy SOL if it drops to $80",
  "Send 10 USDC to a friend",
  "What are the best stablecoin yields?",
  "How do I buy SOL with naira?",
];

/** A slow strip of real requests. Each one opens the app with it queued. Pauses on hover. */
export default function PromptMarquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {PROMPTS.map((p) => (
        <li key={p}>
          <Link href={`/app?q=${encodeURIComponent(p)}`} tabIndex={hidden ? -1 : undefined}>
            {p}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label="Things you can ask">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
