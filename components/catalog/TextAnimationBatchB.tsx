"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import "./TextAnimationBatchB.css";

/* =========================================================
   SplitFlapText — terminal-board tiles flip down to letters
   ========================================================= */
const FLAP_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function SplitFlapText({ text = "ON TIME" }: { text?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const rm = useReducedMotion();
  const letters = React.useMemo(() => text.split(""), [text]);
  const [steps, setSteps] = useState<number[]>(() => letters.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started) return;
    setStarted(true);
    if (rm) return;
    setSteps(letters.map((_, i) => 5 + i * 2));
  }, [inView, started, rm, letters]);

  useEffect(() => {
    if (!started || steps.every((s) => s <= 0)) return;
    const t = setTimeout(() => setSteps((prev) => prev.map((s) => Math.max(0, s - 1))), 70);
    return () => clearTimeout(t);
  }, [steps, started]);

  return (
    <span ref={ref} className="gu-txb-flap" aria-label={text}>
      {letters.map((ch, i) => {
        if (ch === " ") return <span key={i} className="gu-txb-flap-gap" aria-hidden="true" />;
        const left = steps[i] ?? 0;
        const glyph = left > 0 ? FLAP_GLYPHS[(left * 7 + i * 3) % 26] : ch;
        return (
          <span key={i} className="gu-txb-flap-char" aria-hidden="true">
            <span key={`${glyph}-${left}`} className="gu-txb-flap-glyph">
              {glyph}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/* =========================================================
   CircularText — rotating badge of text on a circle path
   ========================================================= */
export function CircularText({ text = "COPY PASTE SHIP REPEAT • NO INSTALL • " }: { text?: string }) {
  return (
    <div className="gu-txb-circ" role="img" aria-label={text}>
      <svg className="gu-txb-circ-svg" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <defs>
          <path id="gu-txb-circ-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" fill="none" />
        </defs>
        <text className="gu-txb-circ-text">
          <textPath href="#gu-txb-circ-path">{text}</textPath>
        </text>
      </svg>
      <svg className="gu-txb-circ-chev" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
