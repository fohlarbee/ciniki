import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { LEGAL } from "@/components/legal/company";
import { APP_NAME } from "@/components/brand";

export const metadata: Metadata = { title: `Privacy policy · ${APP_NAME}` };

export default function PrivacyPage() {
  const name = APP_NAME;
  return (
    <LegalPage
      title="Privacy policy"
      intro={
        <p>
          {name} is a chat app for Solana DeFi, operated by {LEGAL.company}, a company registered in {LEGAL.country} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This
          policy explains what information {name} handles, why, and who else sees it. {name} has no accounts and never holds your funds or keys, so we handle very
          little.
        </p>
      }
    >
      <h2>What we handle</h2>
      <ul>
        <li>
          <strong>Your public wallet address.</strong> When you connect a wallet, the app sends its public address to our servers to show balances, positions and
          orders, and to prepare transactions. Wallet addresses and their history are already public on the Solana blockchain. We never see or store your private
          keys or seed phrase.
        </li>
        <li>
          <strong>Your chat messages.</strong> What you type is sent to our servers and to our AI provider to write a reply and prepare tickets. We do not keep a
          copy of your conversations on our servers. The conversation lives in your browser tab and is gone when you close or reload it.
        </li>
        <li>
          <strong>Your IP address.</strong> We use it to apply message limits, so one person can&rsquo;t use up the service for everyone. We keep a running count
          per IP address and per wallet that is deleted automatically after the daily window ends. Our hosting provider also records IP addresses in standard
          request logs for security and troubleshooting.
        </li>
        <li>
          <strong>Transactions you approve.</strong> Transactions are signed in your own wallet and sent to the Solana network, where they are public and
          permanent. Nobody, including us, can change or delete them.
        </li>
      </ul>
      <p>
        We do not ask for your name, email address, phone number or ID to use {name}. We do not use advertising trackers, and we do not sell or rent any
        information.
      </p>

      <h2>Usage statistics</h2>
      <p>
        To learn which parts of {name} people use, we count anonymous events, such as a page being opened, a first message being sent or a ticket being
        approved. These counts are daily totals with no wallet address, IP address or cookie attached. We also use Vercel Web Analytics, which records page
        views, the referring website and your country without cookies and without identifying you.
      </p>

      <h2>Buying crypto with cash</h2>
      <p>
        If you choose to buy crypto with a card or bank transfer, you do it on the page of a payment provider such as MoonPay. That provider collects your
        payment details and any identity documents it needs, under its own privacy policy and terms. {name} does not receive your card details or documents. We
        may receive the status of your order, the amount and the wallet address it was sent to.
      </p>

      <h2>Who else processes information</h2>
      <ul>
        <li>
          <strong>Vercel</strong> hosts the app, keeps request logs and provides cookie-free page-view statistics.
        </li>
        <li>
          <strong>Anthropic</strong> runs the AI model that reads your messages and writes replies. Under its commercial API terms, it does not use these
          messages to train its models.
        </li>
        <li>
          <strong>Upstash</strong> stores the temporary message-limit counters and the anonymous daily usage counts.
        </li>
        <li>
          <strong>Jupiter</strong> provides prices, swap routes, lending and orders. It receives your wallet address and the transactions you ask to prepare.
        </li>
        <li>
          <strong>Solana network providers (RPC)</strong> receive your wallet address to read balances and send signed transactions.
        </li>
        <li>
          <strong>DexScreener and DefiLlama</strong> provide public market and yield data. Our servers request this data, so they don&rsquo;t receive your
          information.
        </li>
        <li>
          <strong>Your wallet app</strong>, such as Phantom, Solflare or Jupiter, handles signing under its own privacy policy.
        </li>
      </ul>
      <p>Some of these providers process data outside your country, including in the United States and the European Union.</p>

      <h2>Storage in your browser</h2>
      <p>
        The app stores a small amount of information in your own browser: which wallet you last connected, so it can reconnect, and a short-lived sign-in token
        for Jupiter orders, which is cleared when you close the tab. It also notes which usage events that tab has already counted, so each is
        counted once, and clears this when you close the tab. We don&rsquo;t use cookies for tracking.
      </p>

      <h2>Why we use this information</h2>
      <p>
        We use it only to run the service you asked for: showing your wallet, answering your messages, preparing transactions, keeping the service fair with
        usage limits, and keeping it secure. Our legal basis is providing the service you request and our legitimate interest in running it safely.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, including under Nigeria&rsquo;s Data Protection Act 2023 and the EU and UK GDPR, you can ask what information we hold about
        you, ask us to correct or delete it, object to how we use it, or complain to your data protection authority. In Nigeria, that is the Nigeria Data
        Protection Commission. Because we keep so little, most requests can be answered quickly. Information already written to the blockchain cannot be deleted
        by anyone.
      </p>

      <h2>Age</h2>
      <p>{name} is not meant for anyone under 18, and we do not knowingly handle information about children.</p>

      <h2>Changes</h2>
      <p>If we change how we handle information, we will update this page and the date at the top.</p>

      <h2>Contact</h2>
      <p>
        For privacy questions or requests, email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
      </p>
    </LegalPage>
  );
}
