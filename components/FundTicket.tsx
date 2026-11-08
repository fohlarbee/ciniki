"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useWallet } from "@solana/wallet-adapter-react";
import Ticket from "./Ticket";
import Icon from "./ui/Icon";
import { APP_NAME } from "./brand";

type Route = "wallet" | "naira" | "soon";

/**
 * How to get SOL or USDC into the connected wallet from outside the app.
 * The app can't take payments itself, so this points to the wallet's own Buy button or a naira exchange.
 */
export default function FundTicket({ address, number, onRefresh, printing }: { address?: string; number?: string; onRefresh?: () => void; printing?: boolean }) {
  const { publicKey, wallet } = useWallet();
  const addr = address || publicKey?.toBase58() || "";
  const walletName = wallet?.adapter.name || "your wallet";
  const [route, setRoute] = useState<Route>("wallet");
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [qr, setQr] = useState("");

  useEffect(() => {
    if (!showQr || !addr || qr) return;
    // Plain address, which every exchange and wallet scanner accepts.
    QRCode.toString(addr, { type: "svg", margin: 1, color: { dark: "#13212b", light: "#ffffff" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [showQr, addr, qr]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(addr);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the address is selectable on the ticket */
    }
  }

  const short = addr ? `${addr.slice(0, 6)}…${addr.slice(-6)}` : "Connect a wallet";

  return (
    <Ticket
      kind="Add funds"
      title="Add SOL or USDC to your wallet"
      number={number}
      lines={[
        { k: "Network", v: "Solana" },
        { k: "Your address", v: short },
      ]}
      checks={[
        { tone: "warn", text: "Only send on the Solana network. Coins sent on another network can be lost." },
        { tone: "ok", text: `Funds go straight to your wallet. ${APP_NAME} never holds them.` },
      ]}
      printing={printing}
      className="fund-ticket"
      footer={
        <>
          <button type="button" className="btn btn-primary btn-lg" onClick={copy} disabled={!addr}>
            <Icon name={copied ? "check" : "copy"} size={16} />
            {copied ? "Address copied" : "Copy address"}
          </button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => setShowQr((s) => !s)} disabled={!addr} aria-expanded={showQr}>
            {showQr ? "Hide QR code" : "Show QR code"}
          </button>
          {onRefresh && (
            <button type="button" className="btn btn-ghost btn-lg" onClick={onRefresh}>
              <Icon name="refresh" size={16} />
              Refresh balance
            </button>
          )}
        </>
      }
    >
      {showQr && (
        <div className="fund-qr">
          {qr ? <span role="img" aria-label="QR code of your wallet address" dangerouslySetInnerHTML={{ __html: qr }} /> : <span className="btn-spinner" />}
          <code>{addr}</code>
        </div>
      )}
      <div className="fund-routes">
        <div className="fund-tabs" role="tablist" aria-label="How to pay">
          <button type="button" role="tab" aria-selected={route === "wallet"} className={route === "wallet" ? "on" : ""} onClick={() => setRoute("wallet")}>
            Card or bank
          </button>
          <button type="button" role="tab" aria-selected={route === "naira"} className={route === "naira" ? "on" : ""} onClick={() => setRoute("naira")}>
            Naira transfer
          </button>
          <button type="button" role="tab" aria-selected={route === "soon"} className={route === "soon" ? "on" : ""} onClick={() => setRoute("soon")}>
            <span className="fund-soon-dot" aria-hidden="true" />
            Coming soon
          </button>
        </div>
        {route === "soon" ? (
          <div className="fund-soon">
            <p>
              <b>Cash in and cash out without leaving {APP_NAME}.</b>
            </p>
            <ul>
              <li>Buy SOL or USDC by bank transfer or card in naira, dollars, euros, pounds and more.</li>
              <li>Cash out to your own bank account.</li>
              <li>Same tickets, same rule: nothing moves until you approve it in your wallet.</li>
            </ul>
            <p className="fund-soon-note">Until then, use the Card or bank and Naira transfer tabs.</p>
          </div>
        ) : route === "wallet" ? (
          <ol className="fund-steps">
            <li>
              Open <b>{walletName}</b> and select <b>Buy</b>.
            </li>
            <li>Choose SOL, or USDC on Solana.</li>
            <li>Pay with a card, Apple Pay, Google Pay or bank transfer, depending on your country.</li>
            <li>The coins arrive in this wallet, usually within minutes.</li>
          </ol>
        ) : (
          <ol className="fund-steps">
            <li>
              Buy USDC or SOL with naira on an exchange you trust, such as <b>Quidax</b>, <b>Busha</b> or <b>Roqqu</b>.
            </li>
            <li>
              Choose <b>Withdraw</b> or <b>Send</b>, paste your address, and pick the <b>Solana (SOL)</b> network.
            </li>
            <li>Send a small amount first to check it arrives.</li>
            <li>Once it lands, ask {APP_NAME} to swap USDC to SOL if you need SOL for fees.</li>
          </ol>
        )}
      </div>
    </Ticket>
  );
}
