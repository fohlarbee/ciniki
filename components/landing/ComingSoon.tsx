"use client";

import { useEffect, useState } from "react";
import Ticket from "../Ticket";
import { APP_NAME } from "../brand";

// Example values in a few of the currencies we plan to support. Both tickets cycle through them together.
const CURRENCIES = [
  { name: "naira", pay: "₦30,000", receive: "Naira" },
  { name: "dollars", pay: "$20", receive: "US dollars" },
  { name: "euros", pay: "€20", receive: "Euros" },
  { name: "pounds", pay: "£20", receive: "Pounds" },
];

/** One word or amount that slides out as the next one slides in. */
function Cycle({ i, items }: { i: number; items: string[] }) {
  return (
    <span className="cycle">
      <span key={i} className="cycle-item">
        {items[i]}
      </span>
    </span>
  );
}

const soon = <span className="soon-pill">Coming soon</span>;

/** Teaser for buying and cashing out with local currency inside the app. Example values only. */
export default function ComingSoon() {
  const name = APP_NAME;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % CURRENCIES.length), 2600);
    return () => clearInterval(t);
  }, []);
  const pick = (key: "name" | "pay" | "receive") => CURRENCIES.map((c) => c[key]);

  return (
    <div className="soon">
      <div className="soon-copy" data-reveal>
        <span className="soon-pill">Coming soon</span>
        <h2>Cash in, cash out</h2>
        <p>
          Soon you&rsquo;ll fund your wallet by bank transfer or card in naira, dollars, euros, pounds and many other currencies, and cash out to your bank
          account, without leaving {name}. Same tickets, same rule: nothing moves until you approve it.
        </p>
        <p className="soon-fine">Until then, add funds from your wallet&rsquo;s Buy button or an exchange. The app shows you how.</p>
      </div>
      <div className="soon-tickets" data-reveal data-stagger>
        <div className="soon-float">
          <Ticket
            kind="On-ramp"
            title={
              <>
                Buy SOL with <Cycle i={i} items={pick("name")} />
              </>
            }
            lines={[
              { k: "You pay", v: <Cycle i={i} items={pick("pay")} /> },
              { k: "Pay with", v: "Bank transfer or card" },
              { k: "You receive", v: "SOL or USDC" },
              { k: "Lands in", v: "Your own wallet" },
            ]}
            footer={soon}
          />
        </div>
        <div className="soon-float">
          <Ticket
            kind="Off-ramp"
            title="Cash out to your bank"
            lines={[
              { k: "You send", v: "50 USDC" },
              { k: "You receive", v: <Cycle i={i} items={pick("receive")} /> },
              { k: "Paid to", v: "Your bank account" },
              { k: "Approved in", v: "Your own wallet" },
            ]}
            footer={soon}
          />
        </div>
      </div>
    </div>
  );
}
