"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import Icon from "../ui/Icon";
import LaunchLink from "../ui/LaunchLink";
import { APP_NAME } from "../brand";
import "@/styles/support.css";

// The project's donation wallet. Public by design: an address can only receive.
export const DONATION_ADDRESS = process.env.NEXT_PUBLIC_DONATION_ADDRESS || "CcrwKDFwsmGCoh7KieS7ZUjXRNkLKUX5aKhbiA34QJqS";
const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";

const PRESETS = { SOL: [0.1, 0.5, 1], USDC: [5, 10, 25] } as const;
type Token = keyof typeof PRESETS;

/** Solana Pay link: wallet apps that scan it open a send screen with the amount filled in. */
function payUrl(token: Token, amount: number) {
  const p = new URLSearchParams({ amount: String(amount), label: APP_NAME, message: `Support ${APP_NAME}` });
  if (token === "USDC") p.set("spl-token", USDC_MINT);
  return `solana:${DONATION_ADDRESS}?${p.toString()}`;
}

/** Why to donate and where the money goes. Used on the landing page and in the app's Donate dialog. */
export function SupportCopy({ titleId }: { titleId?: string }) {
  const name = APP_NAME;
  return (
    <div className="support-copy">
      <h2 id={titleId}>Help fund {name}</h2>
      <p>
        {name} is free to use and open source. Every message costs us AI credits, and the app runs on paid hosting and data services. If it has helped
        you, a donation keeps it running and free for the next person.
      </p>
      <ul className="support-uses">
        <li>AI credits for the assistant</li>
        <li>Hosting, data and the domain</li>
        <li>New features, like buying and cashing out in your own currency</li>
      </ul>
      <p className="support-fine">Donations are gifts. They don&rsquo;t buy tokens, shares or rewards, and they can&rsquo;t be refunded.</p>
    </div>
  );
}

/**
 * The donation card. On the landing page "Send from your wallet" opens the app with the transfer queued;
 * inside the app, pass onSend to queue it in the chat directly.
 */
export default function Support({ onSend }: { onSend?: (ask: string) => void }) {
  const [token, setToken] = useState<Token>("SOL");
  const [amount, setAmount] = useState<number>(PRESETS.SOL[1]);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toString(payUrl(token, amount), { type: "svg", margin: 1, color: { dark: "#13212b", light: "#ffffff" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [token, amount]);

  function pick(t: Token) {
    setToken(t);
    setAmount(PRESETS[t][1]);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(DONATION_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* the address is selectable below */
    }
  }

  // On a computer, the app prepares the transfer as a ticket you approve in your wallet.
  const ask = `Send ${amount} ${token} to ${DONATION_ADDRESS}`;

  return (
    <div className="support-card">
      <div className="support-pick">
        <div className="support-tokens" role="tablist" aria-label="Token">
          {(Object.keys(PRESETS) as Token[]).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={token === t} className={token === t ? "on" : ""} onClick={() => pick(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="support-amounts" role="radiogroup" aria-label="Amount">
          {PRESETS[token].map((a) => (
            <button key={a} type="button" role="radio" aria-checked={amount === a} className={amount === a ? "on" : ""} onClick={() => setAmount(a)}>
              {a} {token}
            </button>
          ))}
        </div>
      </div>

      <div className="support-body">
        <div className="support-qr">
          {qr ? <span role="img" aria-label={`QR code to send ${amount} ${token}`} dangerouslySetInnerHTML={{ __html: qr }} /> : <span className="support-qr-blank" />}
          <small>Scan with Phantom, Solflare or Jupiter on your phone</small>
        </div>
        <div className="support-actions">
          {onSend ? (
            <button type="button" className="btn btn-primary btn-lg" onClick={() => onSend(ask)}>
              Send {amount} {token} from your wallet
            </button>
          ) : (
            <LaunchLink className="btn btn-primary btn-lg" href={`/app?q=${encodeURIComponent(ask)}`}>
              Send {amount} {token} from your wallet
            </LaunchLink>
          )}
          <p className="support-or">or send any amount to</p>
          <code className="support-addr">{DONATION_ADDRESS}</code>
          <div className="support-links">
            <button type="button" className="btn btn-secondary btn-sm" onClick={copy}>
              <Icon name={copied ? "check" : "copy"} size={14} />
              {copied ? "Copied" : "Copy address"}
            </button>
            <a className="btn btn-ghost btn-sm" href={`https://solscan.io/account/${DONATION_ADDRESS}`} target="_blank" rel="noreferrer">
              See donations on Solscan
              <Icon name="external" size={14} />
            </a>
          </div>
          <p className="support-warn">
            <Icon name="alert" size={14} /> Solana network only. SOL or USDC.
          </p>
        </div>
      </div>
    </div>
  );
}
