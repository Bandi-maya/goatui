"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass dev blocks drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: code block with
   copy, search results, empty state. Ink is theme-aware; responsive from the
   start (tighter padding and type under 480px). Visuals live in
   GlassCodeFamily.css. */

const CODE = `export function GlassButton() {
  return (
    <button className="gk-btn">
      Ship it
    </button>
  );
}`;

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassCodeBlock() {
  const [copied, setCopied] = useState(false);
  const draw = useCapPanel(18, 6);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CODE); } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <GlassStage height={240} draw={draw} className="gcx-stage gcx-stage-code" style={{ borderRadius: 18 }} ariaLabel="Code block">
      <div className="gcx-code">
        <div className="gcx-code-bar">
          <span className="gcx-code-file">GlassButton.tsx</span>
          <button type="button" className="gcx-copy" onClick={copy} aria-live="polite">
            {copied ? (
              <><svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5 5 9l4.5-5" /></svg> Copied</>
            ) : (
              <><svg viewBox="0 0 12 12" fill="none"><rect x="4" y="4" width="7" height="7" rx="1.5" /><path d="M8 4V2.5A1.5 1.5 0 0 0 6.5 1H2.5A1.5 1.5 0 0 0 1 2.5v4A1.5 1.5 0 0 0 2.5 8H4" /></svg> Copy</>
            )}
          </button>
        </div>
        <pre><code>{CODE}</code></pre>
      </div>
    </GlassStage>
  );
}

const RESULTS = [
  { t: "GlassModal", s: "components/catalog/GlassNavFamily.tsx", m: "Dialog with backdrop blur" },
  { t: "GlassTooltip", s: "components/catalog/GlassDisplayFamily.tsx", m: "Hover and focus tooltip" },
  { t: "GlassToast", s: "components/catalog/GlassActionsFamily.tsx", m: "Auto-dismissing notification" },
];

type Rect = { left: number; top: number; width: number; height: number };

export function GlassSearchResults() {
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });

  const measure = useCallback(() => {
    const box = boxRef.current;
    const el = box?.querySelector<HTMLElement>(".gcx-result.on");
    if (el && box) {
      const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
  }, [active]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, ihh), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={224} draw={draw} className="gcx-stage gcx-stage-results" style={{ borderRadius: 18 }} ariaLabel="Search results">
      <div className="gcx-results" role="listbox" aria-activedescendant={"gcx-r" + active} ref={boxRef}>
        <div className="gcx-query">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>
          glass t
        </div>
        {RESULTS.map((r, i) => (
          <button
            type="button"
            role="option"
            aria-selected={i === active}
            id={"gcx-r" + i}
            className={"gcx-result" + (i === active ? " on" : "")}
            key={r.t}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <strong>{r.t}</strong>
            <span className="gcx-result-meta">{r.m} - <code>{r.s}</code></span>
          </button>
        ))}
      </div>
    </GlassStage>
  );
}

export function GlassEmptyState({ onReset }: { onReset?: () => void }) {
  const draw = useCapPanel(20, 6);
  return (
    <GlassStage height={236} draw={draw} className="gcx-stage gcx-stage-empty" style={{ borderRadius: 20 }} ariaLabel="Empty state">
      <div className="gcx-empty">
        <span className="gcx-empty-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /><path d="M8.5 11h5" /></svg>
        </span>
        <strong>No components match</strong>
        <p>Try a different search, or clear the filters to see all 598.</p>
        <button type="button" className="gcx-empty-btn" onClick={() => onReset?.()}>Clear filters</button>
      </div>
    </GlassStage>
  );
}
