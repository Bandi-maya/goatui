"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass pickers drawn with the real glass4 engine and the approved
   Drive recipes (cap, capSel) UNMODIFIED: date-picker, theme picker,
   sparkline stat. Ink is theme-aware; responsive from the start (tighter
   padding and type under 480px). Visuals live in GlassPickFamily.css. */

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type Rect = { left: number; top: number; width: number; height: number };

function capPanel(radius: number, margin: number) {
  return ({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  };
}

function useElementRect(containerRef: React.RefObject<HTMLElement | null>, selector: string, deps: unknown[]) {
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  const measure = useCallback(() => {
    const box = containerRef.current;
    const el = box?.querySelector<HTMLElement>(selector);
    const stage = box?.closest("[data-stage]");
    if (el && stage) {
      const er = el.getBoundingClientRect(), br = stage.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  return rect;
}

export function GlassDatePicker({ month = "November 2026", startOffset = 0, days = 30, initial = 28 }: {
  month?: string; startOffset?: number; days?: number; initial?: number;
}) {
  const [sel, setSel] = useState(initial);
  const gridRef = useRef<HTMLDivElement>(null);
  const selRect = useSpringRect(useElementRect(gridRef, ".gpk-day.on", [sel]));
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 5, hh = H / 2 - 5;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (selRect.width > 0) {
      const cx = selRect.left + selRect.width / 2, cy = selRect.top + selRect.height / 2, ihw = selRect.width / 2, ihh = selRect.height / 2;
      glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
    }
  }, [selRect]);
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  return (
    <GlassStage height={264} draw={draw} className="gpk-stage-cal" style={{ borderRadius: 18 }} ariaLabel="Date picker">
      <div className="gpk-cal" role="application" aria-label="Date picker" data-stage>
        <div className="gpk-cal-head">
          <button type="button" className="gpk-nav" aria-label="Previous month">
            <svg viewBox="0 0 14 14" fill="none"><path d="M9 3 5 7l4 4" /></svg>
          </button>
          <strong aria-live="polite">{month}</strong>
          <button type="button" className="gpk-nav" aria-label="Next month">
            <svg viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" /></svg>
          </button>
        </div>
        <div className="gpk-cal-grid" role="grid" ref={gridRef}>
          {DAYS.map((d) => <span key={d} className="gpk-dow" role="columnheader">{d}</span>)}
          {cells.map((d, i) =>
            d === null ? (
              <span key={"x" + i} />
            ) : (
              <button
                key={d}
                type="button"
                role="gridcell"
                aria-selected={d === sel}
                className={"gpk-day" + (d === sel ? " on" : "")}
                onClick={() => setSel(d)}
              >
                {d}
              </button>
            )
          )}
        </div>
      </div>
    </GlassStage>
  );
}

const THEMES = [
  { id: "default", label: "Default", sw: "hsl(var(--primary))" },
  { id: "mono", label: "Mono", sw: "hsl(var(--foreground))" },
  { id: "sand", label: "Sand", sw: "hsl(var(--muted-foreground))" },
  { id: "paper", label: "Paper", sw: "hsl(var(--card))" },
];

export function GlassThemePicker() {
  const [t, setT] = useState("default");
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const boxRef = useRef<HTMLDivElement>(null);
  const swRect = useSpringRect(useElementRect(boxRef, ".gpk-sw.on", [t]));
  const modeRect = useSpringRect(useElementRect(boxRef, ".gpk-mode-btn.on", [mode]));
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 5, hh = H / 2 - 5;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    for (const r of [swRect, modeRect]) {
      if (r.width > 0) {
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2, ihw = r.width / 2, ihh = r.height / 2;
        glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
      }
    }
  }, [swRect, modeRect]);
  return (
    <GlassStage height={172} draw={draw} className="gpk-stage-theme" style={{ borderRadius: 18 }} ariaLabel="Theme picker">
      <div className="gpk-theme" ref={boxRef} data-stage>
        <div className="gpk-theme-row" role="radiogroup" aria-label="Theme">
          {THEMES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={t === x.id}
              className={"gpk-sw" + (t === x.id ? " on" : "")}
              onClick={() => setT(x.id)}
            >
              <span className="gpk-sw-dot" style={{ background: x.sw }} />
              {x.label}
            </button>
          ))}
        </div>
        <div className="gpk-mode" role="group" aria-label="Mode">
          <button type="button" className={"gpk-mode-btn" + (mode === "dark" ? " on" : "")} aria-pressed={mode === "dark"} onClick={() => setMode("dark")}>
            <svg viewBox="0 0 14 14" fill="none"><path d="M12 8.5A5.5 5.5 0 0 1 5.5 2 5.5 5.5 0 1 0 12 8.5Z" /></svg> Dark
          </button>
          <button type="button" className={"gpk-mode-btn" + (mode === "light" ? " on" : "")} aria-pressed={mode === "light"} onClick={() => setMode("light")}>
            <svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2.6" /><path d="M7 1v1.6M7 11.4V13M1 7h1.6M11.4 7H13M2.8 2.8l1.1 1.1M10.1 10.1l1.1 1.1M11.2 2.8l-1.1 1.1M3.9 10.1l-1.1 1.1" /></svg> Light
          </button>
        </div>
      </div>
    </GlassStage>
  );
}

export function GlassSparkline({ label = "Catalog views", value = "12,408", delta = "+18%", points = [4, 6, 5, 8, 7, 10, 9, 12, 11, 14] }: {
  label?: string; value?: string; delta?: string; points?: number[];
}) {
  const max = Math.max(...points);
  const w = 220, h = 56, pad = 4;
  const step = (w - pad * 2) / (points.length - 1);
  const pts = points.map((p, i) => [pad + i * step, h - pad - (p / max) * (h - pad * 2)] as const);
  const line = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L${(w - pad).toFixed(1)} ${h} L${pad} ${h} Z`;
  const draw = useCallback(capPanel(18, 5), []);
  return (
    <GlassStage height={158} draw={draw} className="gpk-stage-spark" style={{ borderRadius: 18 }} ariaLabel={label + " " + value + ", " + delta + " this week"}>
      <div className="gpk-spark" role="img" aria-label={label + " " + value + ", " + delta + " this week"}>
        <div className="gpk-spark-head">
          <span className="gpk-spark-label">{label}</span>
          <span className="gpk-spark-delta">{delta}</span>
        </div>
        <strong className="gpk-spark-value">{value}</strong>
        <svg viewBox={"0 0 " + w + " " + h} preserveAspectRatio="none" aria-hidden="true">
          <path d={area} className="gpk-spark-area" />
          <path d={line} className="gpk-spark-line" />
        </svg>
      </div>
    </GlassStage>
  );
}
