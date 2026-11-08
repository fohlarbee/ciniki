"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Ticket from "../Ticket";
import { EXAMPLES } from "./examples";

const STEP_MS = 3600;

/**
 * Pick a request on the left; the ticket it produces prints on the right.
 * While the section is on screen, a highlighter sweeps down the list and back up, printing each ticket in turn.
 * It pauses on hover and stops for good once the visitor picks a request themselves.
 */
export default function AskList() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const dir = useRef(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [bar, setBar] = useState<{ top: number; height: number } | null>(null);
  const ex = EXAMPLES[index];

  // Autoplay only for visitors who haven't asked for reduced motion.
  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Ping-pong: down to the last request, then back up to the first.
  useEffect(() => {
    if (!auto || paused || !inView) return;
    const t = setTimeout(() => {
      setIndex((i) => {
        if (i + dir.current < 0 || i + dir.current >= EXAMPLES.length) dir.current *= -1;
        return i + dir.current;
      });
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [auto, paused, inView, index]);

  // Move the highlighter to the active request.
  useLayoutEffect(() => {
    const measure = () => {
      // Measure the row (<li>), whose offset is relative to the list.
      const row = itemRefs.current[index]?.parentElement;
      if (row) setBar({ top: row.offsetTop, height: row.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  function pick(i: number) {
    setAuto(false);
    setIndex(i);
  }

  return (
    <div className="ask-grid" ref={rootRef}>
      <ul
        // Keep className fixed: Motion adds .is-in to this element, and a changing className would wipe it.
        className="ask-list"
        data-auto={auto || undefined}
        role="list"
        data-reveal
        data-stagger
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {EXAMPLES.map((e, i) => (
          <li key={e.id}>
            <button
              type="button"
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              aria-pressed={i === index}
              className={i === index ? "on" : ""}
              onClick={() => pick(i)}
            >
              <span className="ask-group">{e.group}</span>
              <span className="ask-prompt">“{e.prompt}”</span>
            </button>
          </li>
        ))}
        {bar && (
          <li className="ask-bar" aria-hidden="true" style={{ transform: `translateY(${bar.top}px)`, height: bar.height }}>
            {auto && !paused && inView && <span key={index} className="ask-progress" style={{ animationDuration: `${STEP_MS}ms` }} />}
          </li>
        )}
      </ul>
      <div className="ask-ticket" data-reveal>
        <div className="ask-float">
          <Ticket
            key={ex.id}
            kind={ex.kind}
            title={ex.title}
            lines={ex.lines}
            checks={ex.checks}
            expiryLabel={ex.expiry}
            printing
            footer={
              ex.infoOnly ? (
                <span className="info-only">Information only. Nothing to sign.</span>
              ) : (
                <>
                  <span className="btn btn-signal btn-lg" aria-hidden="true">
                    Approve in wallet
                  </span>
                  <span className="btn btn-ghost btn-lg" aria-hidden="true">
                    Dismiss
                  </span>
                </>
              )
            }
          />
        </div>
        <p className="demo-caption">Example values. Real tickets use live prices.</p>
      </div>
    </div>
  );
}
