"use client";

import { useRef } from "react";
import Support, { SupportCopy } from "./landing/Support";
import Icon from "./ui/Icon";

/** Header button that opens the "Help fund" card in a dialog. Sending queues the transfer in the chat. */
export default function DonateButton({ onAsk }: { onAsk: (text: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="btn btn-secondary btn-sm donate-btn" onClick={() => ref.current?.showModal()}>
        <Icon name="heart" size={15} />
        <span>Donate</span>
      </button>
      <dialog
        ref={ref}
        className="donate-dialog"
        aria-labelledby="donate-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="donate-sheet">
          <button type="button" className="btn btn-icon donate-close" aria-label="Close" onClick={close}>
            <Icon name="x" />
          </button>
          <SupportCopy titleId="donate-title" />
          <Support
            onSend={(ask) => {
              close();
              onAsk(ask);
            }}
          />
        </div>
      </dialog>
    </>
  );
}
