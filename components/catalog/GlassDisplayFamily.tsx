"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc, useSpringRect } from "./liquid-glass"; 

/* Liquid glass display drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: segmented control,
   tooltip, accordion. Ink is theme-aware; visuals live in
   GlassDisplayFamily.css. */

type Rect = { left: number; top: number; width: number; height: number };

const SEGMENTS = ["Day", "Week", "Month", "Year"];

export function GlassSegmentedControl() {
  const [on, setOn] = useState(1);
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
    const cy = H / 2, hw = W / 2 - 10;
    glass4({ sdf: sdfRR(W / 2, cy, hw, 19, 19), x0: W / 2 - hw - 30, y0: cy - 49, x1: W / 2 + hw + 30, y1: cy + 49, ...RECIPES.capPair });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, ihw = ind.width / 2;
      glass4({ sdf: sdfRR(icx, cy, ihw, 16, 16), x0: icx - ihw - 30, y0: cy - 46, x1: icx + ihw + 30, y1: cy + 46, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={48} draw={draw} ariaLabel="Date range">
      <div className="gd2-seg" role="tablist" ref={rowRef}>
        {SEGMENTS.map((s, i) => (
          <button
            key={s}
            role="tab"
            aria-selected={on === i}
            className={`gd2-seg-btn gd2-ink${on === i ? " on" : ""}`}
            onClick={() => setOn(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </GlassStage>
  );
}

export function GlassTooltip() {
  const [show, setShow] = useState(false);
  const tDraw = useCallback(({ glass4, W, H }: any) => {
    const cx = W / 2, cy = H / 2, r = 22;
    glass4({ sdf: sdfCirc(cx, cy, r), x0: cx - r - 24, y0: cy - r - 24, x1: cx + r + 24, y1: cy + r + 24, ...RECIPES.cap });
  }, []);
  const pDraw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 12), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gd2-tip-wrap">
      <GlassStage height={64} draw={tDraw} ariaLabel="About liquid glass">
        <button
          className="gd2-icon-btn gd2-ink"
          aria-label="About liquid glass"
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          onFocus={() => setShow(true)}
          onBlur={() => setShow(false)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" /><path d="M12 10.5V17" /><circle cx="12" cy="7.4" r=".6" fill="currentColor" />
          </svg>
        </button>
      </GlassStage>
      <div className={`gd2-tip${show ? " show" : ""}`}>
        <GlassStage height={66} draw={pDraw} style={{ borderRadius: 12 }} ariaLabel="Tooltip">
          <div className="gd2-tip-body gd2-ink" role="tooltip">
            Rendered live on a 800&times;600 canvas. Every parameter is tunable.
          </div>
        </GlassStage>
        <span className="gd2-tip-arrow" aria-hidden="true" />
      </div>
    </div>
  );
}

const FAQ = [
  { q: "Does it follow the site theme?", a: "Yes. Every colour reads from the same hsl(var(--token)) variables, so dark, light and every named theme stay in sync with no per-component work." },
  { q: "Can I drop it into any page?", a: "Each component is one self-contained TSX file with its own CSS. Copy the pair into your app and it works - states, keyboard and focus included." },
  { q: "What about reduced motion?", a: "All motion is short, ease-out and under 300ms. Entrances animate opacity and a few pixels of travel, never layout." },
];

export function GlassAccordion() {
  const [open, setOpen] = useState(0);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [h, setH] = useState(238);
  useLayoutEffect(() => {
    const p = measureRef.current;
    setH(12 + 3 * 54 + (open >= 0 && p ? p.offsetHeight + 16 : 0) + 6);
  }, [open]);
  useEffect(() => {
    const onR = () => {
      const p = measureRef.current;
      setH(12 + 3 * 54 + (open >= 0 && p ? p.offsetHeight + 16 : 0) + 6);
    };
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, [open]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gd2-acc-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="FAQ accordion" style={{ borderRadius: 18 }}>
        <div className="gd2-acc">
          {FAQ.map((f, i) => {
            const is = open === i;
            return (
              <div className={`gd2-acc-item${is ? " open" : ""}`} key={f.q}>
                <button
                  className="gd2-acc-head gd2-ink"
                  aria-expanded={is}
                  aria-controls={`gd2-acc-p${i}`}
                  onClick={() => setOpen(is ? -1 : i)}
                >
                  {f.q}
                  <svg className="gd2-acc-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
                </button>
                <div className="gd2-acc-body" id={`gd2-acc-p${i}`} role="region" hidden={!is}>
                  <p className="gd2-ink gd2-dim">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="gd2-ink gd2-dim gd2-acc-measure" ref={measureRef} aria-hidden="true">
          {open >= 0 ? FAQ[open].a : ""}
        </p>
      </GlassStage>
    </div>
  );
}
