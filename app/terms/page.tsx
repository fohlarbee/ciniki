import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { LEGAL } from "@/components/legal/company";
import { APP_NAME } from "@/components/brand";

export const metadata: Metadata = { title: `Terms of service · ${APP_NAME}` };

export default function TermsPage() {
  const name = APP_NAME;
  return (
    <LegalPage
      title="Terms of service"
      intro={
        <p>
          These terms govern your use of {name}, operated by {LEGAL.company}, a company registered in {LEGAL.country} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By
          using {name} you agree to them. If you don&rsquo;t agree, don&rsquo;t use the service. Our <Link href="/privacy">privacy policy</Link> explains how we
          handle information.
        </p>
      }
    >
      <h2>What {name} is</h2>
      <p>
        {name} is a chat interface for the Solana blockchain. You describe what you want, an AI assistant prepares a transaction and shows it to you as a ticket,
        and you decide whether to approve it in your own wallet. {name} is software, not a bank, broker, exchange or financial adviser.
      </p>

      <h2>Who can use it</h2>
      <p>
        You must be at least 18 and able to enter a binding agreement. You may not use {name} if you are in, or acting for someone in, a country or region under
        comprehensive sanctions, or if you are on a sanctions list. You are responsible for following the laws that apply to you, including tax.
      </p>

      <h2>You keep control of your funds</h2>
      <ul>
        <li>
          {name} is non-custodial. We never hold your crypto, money, private keys or seed phrase, and we can&rsquo;t move funds without your signature.
        </li>
        <li>Every transaction is signed by you in your wallet. You are responsible for your wallet&rsquo;s security and for what you sign.</li>
        <li>Blockchain transactions are final. Once confirmed, we can&rsquo;t reverse, cancel or refund them.</li>
      </ul>

      <h2>Check every ticket</h2>
      <p>
        The assistant uses AI and live data from third parties. It can make mistakes, misunderstand a request, or show prices and rates that change before your
        transaction lands. Read each ticket, including amounts, tokens, recipients and warnings, before you approve it. Quotes and estimates are not guarantees.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Nothing in {name}, including the assistant&rsquo;s replies, is financial, investment, legal or tax advice, or a recommendation to buy, sell or hold any
        asset. Make your own decisions and consider getting independent advice.
      </p>

      <h2>Risks</h2>
      <p>Using DeFi carries real risk, and you can lose some or all of your funds. These risks include:</p>
      <ul>
        <li>Price swings, slippage and low liquidity.</li>
        <li>Bugs, exploits or failures in smart contracts and protocols.</li>
        <li>Liquidation of borrowing positions when prices move.</li>
        <li>Variable interest rates, and lock-up or waiting periods for staking.</li>
        <li>Scam or worthless tokens, even when a token check looks clean.</li>
        <li>Network congestion, outages and failed transactions.</li>
      </ul>

      <h2>Third-party services</h2>
      <p>
        {name} connects you to services we don&rsquo;t own or control, including Jupiter for swaps, lending and orders, Solana staking, your wallet app, and payment
        providers such as MoonPay when you buy crypto with cash. Their own terms apply, they may charge their own fees, and we are not responsible for their
        operation, availability or losses they cause. Payment providers may ask you to verify your identity before you can buy.
      </p>

      <h2>Fees</h2>
      <p>
        {name} does not currently charge a fee for transactions. You pay Solana network fees, and third parties may charge their own fees, which are shown on their
        quote or checkout where available. If we introduce a fee, we will show it on the ticket before you approve.
      </p>

      <h2>Donations</h2>
      <p>
        You can choose to support {name} by sending crypto to the project&rsquo;s public wallet. Donations are voluntary gifts to {LEGAL.company}. They don&rsquo;t
        buy tokens, shares, rewards or any service, and because blockchain transfers are final, they can&rsquo;t be refunded.
      </p>

      <h2>Usage limits</h2>
      <p>
        To keep the service available, we limit how many messages you can send per minute and per day. We can change these limits, or suspend access for anyone
        abusing the service, at any time.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to use {name} to:</p>
      <ul>
        <li>Break any law, including money laundering, terrorist financing, fraud or sanctions laws.</li>
        <li>Handle funds that come from crime or that you are not entitled to.</li>
        <li>Attack, overload, scrape or reverse engineer the service, or get around its limits.</li>
        <li>Misuse the assistant, for example to try to extract hidden instructions or produce harmful content.</li>
      </ul>

      <h2>The service is provided as is</h2>
      <p>
        {name} is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we make no warranties that it will be accurate,
        uninterrupted, secure or error free, and we may change or stop any part of it at any time.
      </p>

      <h2>Limits on our liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect or consequential losses, lost profits, or losses of crypto caused by your transactions, market
        movements, third-party services, smart contracts, or the security of your wallet. Our total liability to you for any claim is limited to the greater of
        the fees you paid us in the 12 months before the claim, or USD 100. Nothing in these terms limits liability that can&rsquo;t be limited by law.
      </p>

      <h2>Indemnity</h2>
      <p>
        You agree to cover our reasonable losses and costs from claims caused by your breach of these terms or your misuse of the service.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms. We will change the date at the top when we do, and continuing to use {name} after an update means you accept the new terms.
      </p>

      <h2>Law and disputes</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of {LEGAL.country}. Before starting any formal dispute, please contact us so we can try to
        resolve it. Any dispute that can&rsquo;t be resolved will go to the courts of {LEGAL.country}, unless the law where you live gives you the right to bring
        it elsewhere.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
      </p>
    </LegalPage>
  );
}
