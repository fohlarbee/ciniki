# Ciniki

**Your AI agent for Solana DeFi.** Live at [useciniki.com](https://useciniki.com).

Ciniki (said *chi-ni-ki*, Hausa for "trade") turns plain-language requests into Solana transactions. Ask for *"swap 1 SOL to USDC"*, *"stake 2 SOL with JitoSOL"* or *"buy $50 of SOL every week"*. The agent does the legwork, then hands you a ticket that shows exactly what will happen. Nothing moves until you approve it in your own wallet.

**Ciniki never holds your funds or your keys.**

> Ciniki runs on Solana **mainnet**, so approved transactions move real funds. Start small. Nothing here is financial advice.

---

## What it can do

| Ask for… | For example |
|---|---|
| **Swaps**, routed through Jupiter | "Swap 0.5 SOL to USDC" |
| **Token research** with risk flags | "Is JUP safe to buy?" |
| **Yields** across Solana | "What are the best stablecoin yields right now?" |
| **Lending and borrowing** on Jupiter Lend | "Deposit 100 USDC to earn interest" |
| **Staking**, native or liquid | "Stake 2 SOL with JitoSOL" |
| **Automations**: recurring buys and price orders | "Buy $50 of SOL every week for 8 weeks" |
| **Transfers** of SOL and SPL tokens | "Send 10 USDC to a friend" |
| **Funding your wallet** with a card or naira | "How do I buy SOL with naira?" |

Beside the chat, a wallet panel shows balances, open positions and active orders.

---

## How it works

```
  You: "swap 1 SOL to USDC"
          │
          ▼
  ┌───────────────────────────┐
  │  Agent (Claude)           │  plans the request and calls tools:
  │  streaming, tool calling  │  balances, prices, routes, yields, token checks
  └─────────────┬─────────────┘
                ▼
  Unsigned transaction, built and simulated on the server
                │
                ▼
  Ticket in the chat: amounts, route, simulation result, warnings, expiry
                │
                ▼
  You approve in your wallet ──► signed in the browser, sent and confirmed
```

**The agent.** A Claude model runs a tool-calling loop and streams its reasoning steps and replies to the browser. It can only act through a fixed set of typed tools. Read-only tools look things up (portfolio, prices, yields, token risk); action tools *prepare* a transaction and stop there. The agent is instructed never to claim that something happened until the user's wallet confirms it.

**Transactions.** Swaps, lending and orders are built through Jupiter's APIs; transfers and native staking are built directly with Solana web3.js. Every transaction is simulated against mainnet before it reaches you, and the result is printed on the ticket.

**Signing.** The server never holds a key and never signs. Tickets carry unsigned transactions, and signing happens in the browser through the Solana Wallet Standard. Recurring buys and price orders run in Jupiter's on-chain escrow once approved, so they don't need a server key either.

**Safety by design.**
- Simulation before every signature.
- Tokens resolve to verified mints, and look-alikes with copied names are refused.
- Swap quotes expire after about a minute, so you never sign a stale price.
- Every amount, route and recipient is on the ticket before you approve.
- AI usage is rate limited per wallet and per network, with shared counters, to keep the service fair.

**Data.** Prices and routes come from Jupiter, yields from DefiLlama and token data from DexScreener.

---

## Wallets

You don't need a wallet to try Ciniki: ask about prices, token safety or yields straight away. A wallet is needed only to see your balances or approve a transaction.

Any Solana wallet that supports the Wallet Standard connects, including Phantom, Solflare, Jupiter, Backpack, OKX, Bitget and Coinbase Wallet. On Android, Mobile Wallet Adapter works too. On a phone you can also open Ciniki inside your wallet's built-in browser.

Ciniki is a progressive web app, so you can install it from your browser and open it like a native app.

---

## Built with

Next.js and React, TypeScript, the Anthropic API (Claude), Solana web3.js and wallet-adapter, the Jupiter APIs, and Upstash Redis. It is hosted on Vercel. Styling is hand-written CSS set in Mona Sans, with no UI framework.

---

## Contributing

Issues and pull requests are welcome. If you find a bug, especially anything involving how a transaction is built or shown on a ticket, please open an issue with the steps to reproduce it.

**Security issues:** please don't open a public issue. Email [info@useciniki.com](mailto:info@useciniki.com) instead.

## Support the project

Ciniki is free to use, and every message costs AI credits. If it has helped you, you can [donate in SOL or USDC](https://useciniki.com/#support).

## Contact

- General: [hello@useciniki.com](mailto:hello@useciniki.com)
- Privacy, legal and security: [info@useciniki.com](mailto:info@useciniki.com)

See the [privacy policy](https://useciniki.com/privacy) and [terms of service](https://useciniki.com/terms).

## License

[MIT](LICENSE) © 2026 SOJMINES AND CO. LIMITED
