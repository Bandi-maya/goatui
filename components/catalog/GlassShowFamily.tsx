"use client";

import { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass showcase surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: carousel, chat thread, meter set.
   Panels are canvas glass; controls over the glass stay DOM. Theme-aware
   ink; responsive from the start; natural width, never stretched. Overlay
   content is always POSITIONED so it paints above the absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- carousel ---------- */

const SLIDES = ["GlassCard", "GlassModal", "GlassToast"];

export function GlassCarousel() {
  const [i, setI] = useState(0);
  const draw = useCallback(drawCap(22), []);
  const go = (d: number) => setI((cur) => (cur + d + SLIDES.length) % SLIDES.length);
  return (
    <div className="gsh-carousel-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 22 }} />
      <div className="gsh-carousel" aria-roledescription="carousel" aria-label="Featured components">
        <div className="gsh-slide" role="group" aria-label={"Slide " + (i + 1) + " of " + SLIDES.length} key={i}>
          <span className="gsh-slide-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 10h18" /></svg>
          </span>
          <strong>{SLIDES[i]}</strong>
          <p>Live preview with your theme</p>
        </div>
        <div className="gsh-carousel-nav">
          <button aria-label="Previous slide" onClick={() => go(-1)}>
            <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg>
          </button>
          <div className="gsh-dots" role="tablist" aria-label="Slides">
            {SLIDES.map((s, n) => (
              <button
                key={s}
                role="tab"
                aria-selected={n === i}
                aria-label={"Slide " + (n + 1) + ": " + s}
                className={"gsh-dot" + (n === i ? " now" : "")}
                onClick={() => setI(n)}
              />
            ))}
          </div>
          <button aria-label="Next slide" onClick={() => go(1)}>
            <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- chat thread ---------- */

const MSGS = [
  { id: 1, me: false, text: "Did the new glass batch land?" },
  { id: 2, me: true, text: "Yes, 89 components and counting." },
  { id: 3, me: false, text: "The dark theme looks incredible." },
];

export function GlassChatThread() {
  const draw = useCallback(drawCap(22), []);
  return (
    <div className="gsh-chat-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 22 }} />
      <div className="gsh-chat" role="log" aria-label="Conversation">
        {MSGS.map((m) => (
          <div key={m.id} className={"gsh-msg" + (m.me ? " me" : "")}>
            <p>{m.text}</p>
          </div>
        ))}
        <div className="gsh-typing" aria-label="Bandi is typing">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}

/* ---------- meter set ---------- */

const METERS = [
  { label: "Design", val: 92 },
  { label: "Motion", val: 78 },
  { label: "Access", val: 85 },
];

export function GlassMeterSet() {
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gsh-meters-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gsh-meters">
        {METERS.map((m) => (
          <div key={m.label} className="gsh-meter">
            <div className="gsh-meter-head">
              <span>{m.label}</span>
              <strong>{m.val}</strong>
            </div>
            <div className="gsh-meter-bar" role="meter" aria-valuenow={m.val} aria-valuemin={0} aria-valuemax={100} aria-label={m.label}>
              <span style={{ width: m.val + "%" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
