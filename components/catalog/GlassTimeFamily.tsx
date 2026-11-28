"use client";

import { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass navigation surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: breadcrumb, pagination, mini
   calendar. Panels are canvas glass; controls over the glass stay DOM.
   Theme-aware ink; responsive from the start; natural width, never
   stretched. Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- breadcrumb ---------- */

const CRUMBS = ["Components", "Liquid glass", "GlassCard"];

export function GlassBreadcrumb() {
  const draw = useCallback(drawCap(99), []);
  return (
    <div className="gtm-crumbs-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 99 }} />
      <nav className="gtm-crumbs" aria-label="Breadcrumb">
        <ol>
          {CRUMBS.map((c, i) => (
            <li key={c}>
              {i < CRUMBS.length - 1 ? (
                <>
                  <a href="#" onClick={(e) => e.preventDefault()}>{c}</a>
                  <svg viewBox="0 0 8 8" fill="none" aria-hidden="true"><path d="M3 1.5 5.5 4 3 6.5" /></svg>
                </>
              ) : (
                <span aria-current="page">{c}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

/* ---------- pagination ---------- */

export function GlassPagination() {
  const [page, setPage] = useState(2);
  const total = 7;
  const draw = useCallback(drawCap(14), []);
  return (
    <div className="gtm-pages-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 14 }} />
      <nav className="gtm-pages" aria-label="Pagination">
        <button className="gtm-page-arrow" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg>
        </button>
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={"gtm-page" + (n === page ? " now" : "")}
            aria-current={n === page ? "page" : undefined}
            aria-label={"Page " + n}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
        <button className="gtm-page-arrow" aria-label="Next page" disabled={page === total} onClick={() => setPage((p) => p + 1)}>
          <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
        </button>
      </nav>
    </div>
  );
}

/* ---------- mini calendar ---------- */

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function GlassMiniCalendar() {
  const [picked, setPicked] = useState(14);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const offset = 5; // month starts on Saturday of the first visual week
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gtm-cal-wrap">
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <div className="gtm-cal">
        <div className="gtm-cal-head">
          <button aria-label="Previous month"><svg viewBox="0 0 10 10" fill="none"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg></button>
          <strong>November 2026</strong>
          <button aria-label="Next month"><svg viewBox="0 0 10 10" fill="none"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg></button>
        </div>
        <div className="gtm-cal-week" role="row">
          {WEEK.map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="gtm-cal-grid" role="grid" aria-label="November 2026">
          {Array.from({ length: offset }, (_, i) => <span key={"b" + i} />)}
          {days.map((d) => (
            <button
              key={d}
              className={"gtm-day" + (d === picked ? " now" : "") + (d === 28 ? " today" : "")}
              aria-pressed={d === picked}
              aria-label={"November " + d + (d === 28 ? " (today)" : "")}
              onClick={() => setPicked(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
