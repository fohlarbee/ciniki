"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import WalletButton from "./WalletButton";
import DonateButton from "./DonateButton";
import Chat from "./Chat";
import Desk from "./Desk";
import Icon from "./ui/Icon";
import { APP_NAME } from "./brand";
import { trackOnce } from "@/lib/track";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [ask, setAsk] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const { connected } = useWallet();
  const [view, setView] = useState<"chat" | "wallet">("chat");
  const name = APP_NAME;

  const onChanged = useCallback(() => setTimeout(() => setRefreshKey((k) => k + 1), 2500), []);
  const clearAsk = useCallback(() => setAsk(null), []);
  const clearDraft = useCallback(() => setDraft(null), []);

  // A prompt from the landing page or a shared link arrives as ?q=. Chat decides whether to send it or prefill it.
  useEffect(() => {
    trackOnce("app_open");
    const q = new URLSearchParams(window.location.search).get("q")?.trim();
    if (q) {
      setDraft(q.slice(0, 500));
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (connected) trackOnce("wallet_connected");
  }, [connected]);

  return (
    <div className="shell">
      <header className="top">
        <Link href="/" className="logo" aria-label={`${name} home`}>
          <span className="logo-mark">
            <Icon name="logo" />
          </span>
          <span>{name}</span>
          <span className="net-label">Solana mainnet</span>
        </Link>
        <div className="top-end">
          <DonateButton
            onAsk={(t) => {
              setView("chat");
              setAsk(t);
            }}
          />
          <WalletButton />
        </div>
      </header>

      <div className="view-switch" role="tablist" aria-label="View">
        <span className="view-switch-thumb" data-pos={view} aria-hidden="true" />
        <button role="tab" aria-selected={view === "chat"} className={view === "chat" ? "on" : ""} onClick={() => setView("chat")}>
          <Icon name="chat" size={16} /> Chat
        </button>
        <button role="tab" aria-selected={view === "wallet"} className={view === "wallet" ? "on" : ""} onClick={() => setView("wallet")}>
          <Icon name="wallet" size={16} /> Wallet
        </button>
      </div>

      <main className={`main view-${view}`}>
        <Chat onChanged={onChanged} pendingAsk={ask} clearAsk={clearAsk} draft={draft} clearDraft={clearDraft} />
        <Desk
          refreshKey={refreshKey}
          onAsk={(t) => {
            setView("chat");
            setAsk(t);
          }}
        />
      </main>
    </div>
  );
}
