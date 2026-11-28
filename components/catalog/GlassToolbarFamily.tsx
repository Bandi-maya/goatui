"use client";

import React, { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc } from "./liquid-glass";

/* Liquid glass utility surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED:
   floating context toolbar, video card, pricing toggle.
   Colours for text/icons come only from site theme variables; visuals live
   in GlassToolbarFamily.css. */

const TOOLS = [
  { id: "bold", label: "Bold", path: "M3 3h4.2a2.4 2.4 0 0 1 0 4.8H3zM3 7.8h5a2.6 2.6 0 0 1 0 5.2H3z" },
  { id: "italic", label: "Italic", path: "M6 3h5M5 13h5M9 3 7 13" },
  { id: "link", label: "Insert link", path: "M6.5 9.5a3 3 0 0 0 4.2.3l2-2a3 3 0 0 0-4.2-4.2l-1.1 1M9.5 6.5a3 3 0 0 0-4.2-.3l-2 2a3 3 0 0 0 4.2 4.2l1.1-1" },
];

export function GlassContextToolbar() {
  const [active, setActive] = useState<string[]>(["bold"]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = Math.min(W / 2 - 24, 190), hh = 26;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, hh), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
    TOOLS.forEach((t, i) => {
      if (!active.includes(t.id)) return;
      const cx = W / 2 + (i - 2) * 44, r = 19;
      glass4({ sdf: sdfCirc(cx, cy, r), x0: cx - r - 24, y0: cy - r - 24, x1: cx + r + 24, y1: cy + r + 24, ...RECIPES.capSel });
    });
  }, [active]);
  return (
    <div className="gtb-wrap">
      <p className="gtb-sample">
        Select some text and the <mark>glass toolbar</mark> floats above it.
      </p>
      <GlassStage height={84} draw={draw} ariaLabel="Text formatting toolbar">
        {TOOLS.map((t, i) => {
          const on = active.includes(t.id);
          return (
            <button
              key={t.id}
              className={"gtb-btn gtb-ink" + (on ? " on" : "")}
              style={{ marginLeft: (i - 2) * 44 }}
              aria-label={t.label}
              aria-pressed={on}
              onClick={() => setActive((a) => (on ? a.filter((x) => x !== t.id) : [...a, t.id]))}
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={t.path} /></svg>
            </button>
          );
        })}
        <span className="gtb-sep" aria-hidden="true" />
        <button className="gtb-btn gtb-ink gtb-done" style={{ marginLeft: 88 }} aria-label="Done">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3.5 3.5L13 4.5" /></svg>
        </button>
      </GlassStage>
    </div>
  );
}

export function GlassVideoCard() {
  const [playing, setPlaying] = useState(false);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = Math.min(W / 2 - 24, 250), hh = 72;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 26), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    const r = 28;
    glass4({ sdf: sdfCirc(W / 2, cy, r), x0: W / 2 - r - 24, y0: cy - r - 24, x1: W / 2 + r + 24, y1: cy + r + 24, ...RECIPES.cap });
  }, []);
  return (
    <figure className="gtb-video">
      <GlassStage height={170} draw={draw} ariaLabel="Video card">
        <button
          className={"gtb-play gtb-ink" + (playing ? " playing" : "")}
          aria-label={playing ? "Pause" : "Play"}
          aria-pressed={playing}
          onClick={() => setPlaying((p) => !p)}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            {playing ? <path d="M5 3.5v9M11 3.5v9" /> : <path d="M5 3.5 12.5 8 5 12.5z" fill="currentColor" stroke="none" />}
          </svg>
        </button>
        <span className="gtb-duration gtb-ink">2:41</span>
      </GlassStage>
      <figcaption className="gtb-video-meta">
        <strong>Building the liquid-glass button</strong>
        <span>Recipe walkthrough - 4 days ago</span>
      </figcaption>
    </figure>
  );
}

const TIERS = {
  monthly: { price: "$12", note: "per month, billed monthly" },
  yearly: { price: "$96", note: "per year - two months free" },
};

export function GlassPricingToggle() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const t = TIERS[cycle];
  const draw = useCallback(({ glass4, W, H }: any) => {
    const pw = 62, ph = 19;
    const cL = W / 2 - 68, cR = W / 2 + 68, ty = 26;
    glass4({ sdf: sdfRR(cL, ty, pw, ph, ph), x0: cL - pw - 30, y0: ty - ph - 30, x1: cL + pw + 30, y1: ty + ph + 30, ...(cycle === "monthly" ? RECIPES.capSel : RECIPES.capPair) });
    glass4({ sdf: sdfRR(cR, ty, pw, ph, ph), x0: cR - pw - 30, y0: ty - ph - 30, x1: cR + pw + 30, y1: ty + ph + 30, ...(cycle === "yearly" ? RECIPES.capSel : RECIPES.capPair) });
    const hw = Math.min(W / 2 - 24, 210), hh = 92, cy = 152;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 22), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
  }, [cycle]);
  return (
    <GlassStage height={252} draw={draw} ariaLabel="Pricing toggle">
      <button className={"gtb-cycle gtb-ink" + (cycle === "monthly" ? " on" : "")} style={{ top: 26, marginLeft: -68 }} aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>
        Monthly
      </button>
      <button className={"gtb-cycle gtb-ink" + (cycle === "yearly" ? " on" : "")} style={{ top: 26, marginLeft: 68 }} aria-pressed={cycle === "yearly"} onClick={() => setCycle("yearly")}>
        Yearly
      </button>
      <div className="gtb-card gtb-ink">
        <span className="gtb-tier-name">Pro</span>
        <span className="gtb-tier-price" aria-live="polite">{t.price}</span>
        <span className="gtb-tier-note">{t.note}</span>
        <ul className="gtb-tier-feats">
          <li>All glass components</li>
          <li>Every theme, dark and light</li>
          <li>New families monthly</li>
        </ul>
        <button className="gtb-tier-cta" type="button">Get Pro</button>
      </div>
    </GlassStage>
  );
}
