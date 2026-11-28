"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc, useSpringRect } from "./liquid-glass"; 

/* Liquid glass navigation, modal and tabs drawn with the real glass4 engine
   and the approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED.
   Text/icon colours come only from theme-aware ink; visuals live in
   GlassNavFamily.css. */

const NAV_ITEMS = ["Components", "Themes", "Docs", "Pricing"];

type Rect = { left: number; top: number; width: number; height: number };

export function GlassNavBar() {
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });

  const measure = useCallback(() => {
    const el = linksRef.current?.children[on] as HTMLElement | undefined;
    const box = linksRef.current?.parentElement;
    if (el && box) {
      const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
  }, [on]);
  useLayoutEffect(measure, [measure, open]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 12, hh = H / 2 - 10;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 24), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
    if (W > 600) {
      const cw = 55, ccx = W - 12 - cw;
      glass4({ sdf: sdfRR(ccx, 32, cw, 18, 18), x0: ccx - cw - 30, y0: 32 - 48, x1: ccx + cw + 30, y1: 32 + 48, ...RECIPES.cap });
    }
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, Math.min(17, ihh)), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind, open]);
  return (
    <GlassStage height={open ? 236 : 64} draw={draw} ariaLabel="Primary navigation" style={{ borderRadius: 24 }}>
      <nav className="gn2-nav" aria-label="Primary">
        <span className="gn2-logo gn2-ink">
          <img className="gn2-mark" src="/goat-red/assets/goat-logo.png" alt="" aria-hidden="true" />GOAT
        </span>
        <div className={`gn2-links${open ? " open" : ""}`} ref={linksRef}>
          {NAV_ITEMS.map((n, i) => (
            <button
              key={n}
              className={`gn2-link gn2-ink${on === i ? " on" : ""}`}
              aria-current={on === i ? "page" : undefined}
              onClick={() => { setOn(i); setOpen(false); }}
            >
              {n}
            </button>
          ))}
        </div>
        <button className="gn2-cta gn2-ink" onClick={() => setOn(0)}>Get started</button>
        <button className="gn2-burger gn2-ink" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </nav>
    </GlassStage>
  );
}

export function GlassModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    glass4({ sdf: sdfRR(W / 2, H / 2, 86, 20, 20), x0: W / 2 - 116, y0: H / 2 - 50, x1: W / 2 + 116, y1: H / 2 + 50, ...RECIPES.cap });
  }, []);
  const mDraw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 14, hh = H / 2 - 14;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <>
      <GlassStage height={84} draw={draw} ariaLabel="Open modal button">
        <button className="gn2-open gn2-ink" onClick={() => setOpen(true)}>Open modal</button>
      </GlassStage>
      {open && (
        <div className="gn2-overlay" onClick={() => setOpen(false)}>
          <div className="gn2-modal" onClick={(e) => e.stopPropagation()}>
            <GlassStage height={252} draw={mDraw} style={{ borderRadius: 22 }} ariaLabel="Publish changes dialog">
              <div
                className="gn2-modal-body"
                role="dialog"
                aria-modal="true"
                aria-label="Publish changes"
              >
                <button className="gn2-x gn2-ink" aria-label="Close" onClick={() => setOpen(false)}>
                  <svg viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" /></svg>
                </button>
                <h4 className="gn2-ink">Publish changes</h4>
                <p className="gn2-ink gn2-dim">Your edits go live on the site immediately. The theme keeps every colour in sync, dark and light.</p>
                <div className="gn2-actions">
                  <button className="gn2-btn gn2-ink" onClick={() => setOpen(false)}>Cancel</button>
                  <button className="gn2-btn gn2-primary" onClick={() => setOpen(false)}>Publish</button>
                </div>
              </div>
            </GlassStage>
          </div>
        </div>
      )}
    </>
  );
}

const TAB_ITEMS = [
  { n: "Preview", p: "The live render of the component, exactly as it ships. Drag it, click it, resize it." },
  { n: "Code", p: "One self-contained TSX file. Colours read from theme variables, so dark and light stay in sync." },
  { n: "Usage", p: "Drop it into any page. Every control works out of the box - states, focus and keyboard included." },
];

export function GlassTabs() {
  const [on, setOn] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });

  const measure = useCallback(() => {
    const el = rowRef.current?.children[on] as HTMLElement | undefined;
    const box = rowRef.current?.parentElement;
    if (el && box) {
      const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
  }, [on]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 16;
    glass4({ sdf: sdfRR(W / 2, 32, hw, 24, 24), x0: W / 2 - hw - 30, y0: 2, x1: W / 2 + hw + 30, y1: 62, ...RECIPES.capPair });
    const phh = (H - 72) / 2, pcy = 64 + phh;
    glass4({ sdf: sdfRR(W / 2, pcy, hw, phh, 18), x0: W / 2 - hw - 30, y0: pcy - phh - 30, x1: W / 2 + hw + 30, y1: pcy + phh + 30, ...RECIPES.cap });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, ihw = ind.width / 2;
      glass4({ sdf: sdfRR(icx, 32, ihw, 16, 16), x0: icx - ihw - 30, y0: 2, x1: icx + ihw + 30, y1: 62, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={176} draw={draw} ariaLabel="Liquid glass tabs with panel">
      <div className="gn2-tabs" role="tablist" ref={rowRef}>
        {TAB_ITEMS.map((t, i) => (
          <button
            key={t.n}
            className={`gn2-tab gn2-ink${on === i ? " on" : ""}`}
            role="tab"
            aria-selected={on === i}
            onClick={() => setOn(i)}
          >
            {t.n}
          </button>
        ))}
      </div>
      <div className="gn2-panel gn2-ink gn2-dim" role="tabpanel">{TAB_ITEMS[on].p}</div>
    </GlassStage>
  );
}
