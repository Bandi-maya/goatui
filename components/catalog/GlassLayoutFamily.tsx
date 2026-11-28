"use client";

import React, { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass layout blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: footer,
   hero, newsletter signup. Ink is theme-aware; visuals live in
   GlassLayoutFamily.css. */

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassFooter() {
  const cols = [
    { h: "Product", ls: ["Components", "Themes", "Playground", "Changelog"] },
    { h: "Docs", ls: ["Get started", "Theming", "Recipes", "FAQ"] },
    { h: "Company", ls: ["About", "Blog", "Contact"] },
  ];
  const draw = useCapPanel(20, 6);
  return (
    <GlassStage height={318} draw={draw} ariaLabel="Site footer" style={{ borderRadius: 20 }}>
      <footer className="gy-footer">
        <div className="gy-footer-brand">
          <img className="gy-footer-logo" src="/goat-red/assets/goat-logo.png" alt="" aria-hidden="true" />
          <div>
            <strong className="gy-ink">GOAT UI</strong>
            <p className="gy-ink gy-dim">Liquid glass components that read your theme. Dark, light and everything between.</p>
          </div>
        </div>
        <nav className="gy-footer-cols" aria-label="Footer">
          {cols.map((c) => (
            <div className="gy-footer-col" key={c.h}>
              <h4 className="gy-ink">{c.h}</h4>
              <ul>
                {c.ls.map((l) => (
                  <li key={l}><a className="gy-ink gy-dim" href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="gy-footer-base gy-ink gy-dim">
          <span>&copy; 2026 GOAT UI</span>
          <span>Built on theme variables</span>
        </div>
      </footer>
    </GlassStage>
  );
}

export function GlassHero() {
  const draw = useCapPanel(20, 6);
  const measureRef = React.useRef<HTMLDivElement>(null);
  const [h, setH] = useState(248);
  React.useLayoutEffect(() => {
    const el = measureRef.current;
    if (el) setH(el.offsetHeight);
    const onR = () => { const e2 = measureRef.current; if (e2) setH(e2.offsetHeight); };
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);
  const content = (
    <>
      <span className="gy-hero-eyebrow">New - 23 glass components</span>
      <h1 className="gy-ink">Liquid glass for every screen.</h1>
      <p className="gy-ink gy-dim">Drop-in TSX components that blur, bend light and read your site theme. No runtime dependencies.</p>
      <div className="gy-hero-ctas">
        <button className="gy-cta-primary" onClick={() => {}}>Browse components</button>
        <button className="gy-cta-ghost gy-ink" onClick={() => {}}>Read the docs</button>
      </div>
    </>
  );
  return (
    <GlassStage height={h} draw={draw} ariaLabel="Hero" style={{ borderRadius: 20 }}>
      <section className="gy-hero">{content}</section>
      <div className="gy-hero gy-hero-measure" ref={measureRef} aria-hidden="true">{content}</div>
    </GlassStage>
  );
}

export function GlassNewsletterSignup() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const valid = /.+@.+\..+/.test(email);
  const draw = useCapPanel(18, 6);
  return (
    <GlassStage height={done ? 104 : 148} draw={draw} ariaLabel="Newsletter signup" style={{ borderRadius: 18 }}>
      <div className="gy-news" aria-live="polite">
        {done ? (
          <div className="gy-news-done">
            <span className="gy-news-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
            </span>
            <div>
              <strong className="gy-ink">You are on the list</strong>
              <p className="gy-ink gy-dim">One email when new components ship. No noise.</p>
            </div>
          </div>
        ) : (
          <form
            className="gy-news-form"
            onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}
          >
            <div className="gy-news-copy">
              <strong className="gy-ink">Component drops, monthly</strong>
              <p className="gy-ink gy-dim">New glass components and theme recipes. One email, easy out.</p>
            </div>
            <div className="gy-news-row">
              <input
                type="email"
                required
                placeholder="you@studio.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" disabled={!valid}>Subscribe</button>
            </div>
          </form>
        )}
      </div>
    </GlassStage>
  );
}
