"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass data blocks drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: table
   with status pills, pagination, settings list rows. Ink is theme-aware;
   visuals live in GlassTableFamily.css. */

const ROWS = [
  { name: "glass-navbar", status: "live", updated: "2h ago", size: "4.1 KB" },
  { name: "glass-modal", status: "live", updated: "5h ago", size: "6.8 KB" },
  { name: "glass-table", status: "draft", updated: "1d ago", size: "3.2 KB" },
  { name: "glass-command", status: "live", updated: "2d ago", size: "9.4 KB" },
];

function useCapPanel(radius: number, margin: number) {
  return useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, [radius, margin]);
}

export function GlassTable() {
  const draw = useCapPanel(18, 6);
  return (
    <GlassStage height={232} draw={draw} className="gt-stage gt-stage-table" style={{ borderRadius: 18 }} ariaLabel="Component table">
      <div className="gt-table-wrap">
        <table className="gt-table">
          <thead>
            <tr><th>Component</th><th>Status</th><th>Updated</th><th className="num">Size</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.name}>
                <td className="gt-name">{r.name}</td>
                <td>
                  <span className={"gt-pill " + (r.status === "live" ? "live" : "draft")}>
                    {r.status}
                  </span>
                </td>
                <td className="gt-dim">{r.updated}</td>
                <td className="gt-dim num">{r.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassStage>
  );
}

type Rect = { left: number; top: number; width: number; height: number };

export function GlassPagination() {
  const [page, setPage] = useState(2);
  const total = 5;
  const rowRef = useRef<HTMLElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });

  const measure = useCallback(() => {
    const row = rowRef.current;
    const el = row?.querySelector<HTMLElement>(".gt-page-btn.on");
    if (el && row) {
      const er = el.getBoundingClientRect(), br = row.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
  }, [page]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, 20), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, ihh), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={52} draw={draw} className="gt-stage gt-stage-pages" style={{ borderRadius: 20, width: 284 }} ariaLabel="Pagination">
      <nav className="gt-pages" aria-label="Pagination" ref={rowRef}>
        <button
          className="gt-page-btn"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          aria-label="Previous page"
        >
          <svg viewBox="0 0 12 12" fill="none"><path d="M7.5 2.5 4 6l3.5 3.5" /></svg>
        </button>
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={"gt-page-btn" + (n === page ? " on" : "")}
            aria-current={n === page ? "page" : undefined}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
        <button
          className="gt-page-btn"
          disabled={page === total}
          onClick={() => setPage((p) => Math.min(total, p + 1))}
          aria-label="Next page"
        >
          <svg viewBox="0 0 12 12" fill="none"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
        </button>
      </nav>
    </GlassStage>
  );
}

const LIST = [
  { t: "Public profile", s: "Anyone can find your components", on: true },
  { t: "Theme sync", s: "Follow the site theme automatically", on: true },
  { t: "Usage analytics", s: "Anonymous render counts", on: false },
];

export function GlassListRows() {
  const [state, setState] = useState(LIST);
  const draw = useCapPanel(18, 6);
  return (
    <GlassStage height={212} draw={draw} className="gt-stage gt-stage-list" style={{ borderRadius: 18 }} ariaLabel="Settings list">
      <div className="gt-list" role="list">
        {state.map((r, i) => (
          <div className="gt-row" role="listitem" key={r.t}>
            <div className="gt-row-copy">
              <strong>{r.t}</strong>
              <span>{r.s}</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={r.on}
              aria-label={r.t}
              className={"gt-switch" + (r.on ? " on" : "")}
              onClick={() => setState(state.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))}
            >
              <span className="gt-switch-knob" />
            </button>
          </div>
        ))}
      </div>
    </GlassStage>
  );
}
