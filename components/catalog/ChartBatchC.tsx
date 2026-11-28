"use client";

import * as React from "react";
import "./ChartBatchC.css";

/* ================================================================
   ChartBatchC - 3 more interactive charts (batch 3 of new work).
   Theme variables only; phone-tight responsive.
   ================================================================ */

/* ============ 01 Goal progress bars ============ */

const WEEK = [
  { d: "Mon", v: 62 }, { d: "Tue", v: 88 }, { d: "Wed", v: 45 }, { d: "Thu", v: 96 },
  { d: "Fri", v: 71 }, { d: "Sat", v: 30 }, { d: "Sun", v: 54 },
];
const GOAL = 75;

export function GoalProgressBars() {
  const [sel, setSel] = React.useState<number | null>(null);
  const hit = WEEK.filter((w) => w.v >= GOAL).length;
  return (
    <div className="ch3-stage">
      <div className="ch3-card">
        <header><h3>Daily focus goal</h3><span className="ch3-muted">target {GOAL} min · hit {hit}/7</span></header>
        <div className="ch3-goalchart">
          <span className="ch3-goalline" style={{ bottom: GOAL + "%" }} aria-hidden><b>{GOAL}</b></span>
          {WEEK.map((w, i) => (
            <button key={w.d} type="button" className={sel === i ? "on" : ""} aria-pressed={sel === i}
              aria-label={w.d + ": " + w.v + " minutes"}
              onClick={() => setSel((s) => (s === i ? null : i))}>
              <i className={w.v >= GOAL ? "met" : ""} style={{ height: w.v + "%" }} />
              <span>{w.d}</span>
            </button>
          ))}
        </div>
        <p className="ch3-readout" aria-live="polite">
          {sel === null ? "Tap a day." : `${WEEK[sel].d}: ${WEEK[sel].v} min - ${WEEK[sel].v >= GOAL ? "goal met" : GOAL - WEEK[sel].v + " min short"}.`}
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Sparkline KPI matrix ============ */

const KPIS = [
  { name: "MRR", val: "₹4.2L", delta: +8.1, spark: [22, 28, 26, 34, 39, 44] },
  { name: "Users", val: "8,412", delta: +3.4, spark: [40, 44, 41, 48, 52, 55] },
  { name: "Churn", val: "1.9%", delta: -0.4, spark: [30, 26, 28, 22, 20, 18] },
  { name: "Uptime", val: "99.95%", delta: +0.02, spark: [48, 50, 49, 51, 50, 52] },
  { name: "Tickets", val: "132", delta: -12.5, spark: [52, 46, 40, 38, 30, 26] },
  { name: "Latency", val: "184ms", delta: -6.0, spark: [44, 40, 42, 36, 33, 30] },
];

function sparkPath(vals: number[], w: number, h: number): string {
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  return vals.map((v, i) => `${i ? "L" : "M"}${((i / (vals.length - 1)) * w).toFixed(1)},${(h - 3 - ((v - min) / span) * (h - 6)).toFixed(1)}`).join(" ");
}

export function SparkMatrixGrid() {
  const [sel, setSel] = React.useState<string | null>(null);
  return (
    <div className="ch3-stage">
      <div className="ch3-card wide">
        <header><h3>Health at a glance</h3><span className="ch3-muted">last 6 weeks</span></header>
        <div className="ch3-matrix">
          {KPIS.map((k) => (
            <button key={k.name} type="button" className={sel === k.name ? "on" : ""} aria-pressed={sel === k.name}
              onClick={() => setSel((s) => (s === k.name ? null : k.name))}>
              <span className="k">{k.name}</span>
              <span className="v">{k.val}</span>
              <svg viewBox="0 0 84 26" aria-hidden><path d={sparkPath(k.spark, 84, 26)} className={k.delta >= 0 ? "up" : "down"} /></svg>
              <span className={"d " + (k.delta >= 0 ? "up" : "down")}>{k.delta >= 0 ? "+" : ""}{k.delta}%</span>
            </button>
          ))}
        </div>
        <p className="ch3-readout" aria-live="polite">{sel ? sel + " pinned. Tap again to clear." : "Tap a tile to pin it."}</p>
      </div>
    </div>
  );
}

/* ============ 03 Slope chart ============ */

const SLOPE = [
  { name: "Search", a: 38, b: 56 },
  { name: "Social", a: 44, b: 31 },
  { name: "Email", a: 22, b: 34 },
  { name: "Direct", a: 51, b: 49 },
];

export function SlopeChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  const H = 210, P = 74, W = 420;
  const y = (v: number) => 14 + (1 - v / 60) * (H - 34);
  return (
    <div className="ch3-stage">
      <div className="ch3-card">
        <header><h3>Channel shift</h3><span className="ch3-muted">Q3 to Q4</span></header>
        <svg viewBox={`0 0 ${W} ${H}`} className="ch3-svg">
          {SLOPE.map((s) => {
            const up = s.b >= s.a;
            return (
              <g key={s.name} className={"ch3-slope" + (sel === s.name ? " sel" : "") + (sel && sel !== s.name ? " dim" : "")}
                onClick={() => setSel((x) => (x === s.name ? null : s.name))}>
                <line x1={P} y1={y(s.a)} x2={W - P} y2={y(s.b)} className={up ? "up" : "down"} />
                <circle cx={P} cy={y(s.a)} r="4.5" className={up ? "up" : "down"} />
                <circle cx={W - P} cy={y(s.b)} r="4.5" className={up ? "up" : "down"} />
                <text x={P - 8} y={y(s.a) + 4} className="lbl left">{s.name} {s.a}</text>
                <text x={W - P + 8} y={y(s.b) + 4} className="lbl right">{s.b}</text>
              </g>
            );
          })}
          <text x={P} y={H - 2} className="lbl cap">Q3</text>
          <text x={W - P} y={H - 2} className="lbl cap right">Q4</text>
        </svg>
        <p className="ch3-readout" aria-live="polite">
          {sel === null ? "Tap a line." : (() => { const s = SLOPE.find((x) => x.name === sel)!; return `${s.name}: ${s.a} to ${s.b} (${s.b >= s.a ? "+" : "−"}${Math.abs(s.b - s.a)} pts)`; })()}
        </p>
      </div>
    </div>
  );
}
