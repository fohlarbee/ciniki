import Ticket from "../Ticket";
import { APP_NAME } from "../brand";

const soon = <span className="soon-pill">Coming soon</span>;

/** Teaser for buying and cashing out in naira inside the app. Example values only. */
export default function ComingSoon() {
  const name = APP_NAME;
  return (
    <div className="soon">
      <div className="soon-copy" data-reveal>
        <span className="soon-pill">Coming soon</span>
        <h2>Naira in, naira out</h2>
        <p>
          Soon you&rsquo;ll fund your wallet with a naira bank transfer or a card, and cash out to your Nigerian bank account, without leaving {name}. Same
          tickets, same rule: nothing moves until you approve it.
        </p>
        <p className="soon-fine">Until then, add funds from your wallet&rsquo;s Buy button or a naira exchange. The app shows you how.</p>
      </div>
      <div className="soon-tickets" data-reveal data-stagger>
        <Ticket
          kind="On-ramp"
          title="Buy SOL with naira"
          lines={[
            { k: "You pay", v: "₦20,000" },
            { k: "Pay with", v: "Bank transfer or card" },
            { k: "You receive", v: "SOL or USDC" },
            { k: "Lands in", v: "Your own wallet" },
          ]}
          footer={soon}
        />
        <Ticket
          kind="Off-ramp"
          title="Cash out to your bank"
          lines={[
            { k: "You send", v: "50 USDC" },
            { k: "You receive", v: "Naira" },
            { k: "Paid to", v: "Your bank account" },
            { k: "Approved in", v: "Your own wallet" },
          ]}
          footer={soon}
        />
      </div>
    </div>
  );
}
