"use client";

import React, { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass marketing blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: pricing
   card, testimonial, stats row. Ink is theme-aware; visuals live in
   GlassMarketingFamily.css. */

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassPricingCard() {
  const [yearly, setYearly] = useState(true);
  const price = yearly ? 12 : 15;
  const draw = useCapPanel(20, 6);
  return (
    <div className="gk-price-wrap">
      <GlassStage height={306} draw={draw} ariaLabel="Pro pricing card" style={{ borderRadius: 20 }}>
        <div className="gk-price">
          <div className="gk-price-top">
            <span className="gk-price-plan gk-ink">Pro</span>
            <span className="gk-price-badge">Most popular</span>
          </div>
          <div className="gk-price-row">
            <span className="gk-price-num gk-ink">${price}</span>
            <span className="gk-price-per gk-ink gk-dim">/ seat / month{yearly ? ", billed yearly" : ""}</span>
          </div>
          <label className="gk-switch-row gk-ink">
            <button
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly"
              className={"gk-switch" + (yearly ? " on" : "")}
              onClick={() => setYearly(!yearly)}
            >
              <span className="gk-switch-knob" />
            </button>
            <span>Yearly billing <em>save 20%</em></span>
          </label>
          <ul className="gk-price-list">
            <li className="gk-ink gk-dim">Every liquid glass component</li>
            <li className="gk-ink gk-dim">Unlimited projects and themes</li>
            <li className="gk-ink gk-dim">Priority support</li>
          </ul>
          <button className="gk-cta" onClick={() => {}}>Start free trial</button>
        </div>
      </GlassStage>
    </div>
  );
}

export function GlassTestimonialCard() {
  const draw = useCapPanel(20, 6);
  return (
    <div className="gk-quote-wrap">
      <GlassStage height={224} draw={draw} ariaLabel="Customer testimonial" style={{ borderRadius: 20 }}>
        <figure className="gk-quote">
          <blockquote className="gk-ink">
            Swapped our whole dashboard to these glass components in an afternoon. The theme variables just worked, dark mode included. Nothing else came close.
          </blockquote>
          <figcaption>
            <span className="gk-quote-av" aria-hidden="true">AR</span>
            <span>
              <strong className="gk-ink">Ananya Rao</strong>
              <small className="gk-ink gk-dim">Design lead, Northwind</small>
            </span>
            <span className="gk-quote-stars" aria-label="5 out of 5 stars">★★★★★</span>
          </figcaption>
        </figure>
      </GlassStage>
    </div>
  );
}

export function GlassStatsRow() {
  const stats = [
    { n: "577", l: "components" },
    { n: "14", l: "themes" },
    { n: "0", l: "runtime deps" },
  ];
  const draw = useCapPanel(18, 6);
  return (
    <div className="gk-stats-wrap">
      <GlassStage height={92} draw={draw} ariaLabel="Project stats" style={{ borderRadius: 18 }}>
        <dl className="gk-stats">
          {stats.map((s) => (
            <div className="gk-stat" key={s.l}>
              <dt className="gk-ink gk-dim">{s.l}</dt>
              <dd className="gk-ink">{s.n}</dd>
            </div>
          ))}
        </dl>
      </GlassStage>
    </div>
  );
}
