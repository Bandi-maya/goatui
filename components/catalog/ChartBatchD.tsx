"use client";

import * as React from "react";
import "./ChartBatchD.css";

/* ================================================================
   ChartBatchD - 3 more chart components (batch 4).
   Theme variables only; phone-tight responsive; every control works.
   ================================================================ */

/* ============ 01 Dot plot chart ============ */

const DOT_ROWS = [
  { label: "Search", vals: [12, 34, 58, 41] },
  { label: "Social", vals: [22, 18, 31, 27] },
  { label: "Email", vals: [8, 15, 11, 19] },
  { label: "Direct", vals: [30, 26, 44, 52] },
];
const DOT_COLS = ["Q1", "Q2", "Q3", "Q4"];

export function DotPlotChart() {
  const [sel, setSel] = React.useState<{ r: number; c: number } | null>(null);
  const max = 60;
  return (
    <div className="ch4-stage">
      <div className="ch4-card">
        <header>
          <h3>Channel mix</h3>
          <span className="ch4-muted">share %</span>
        </header>
        <div className="ch4-dotplot" role="grid" aria-label="Channel share by quarter">
          <div className="ch4-dp-corner" />
          {DOT_COLS.map((c) => <span key={c} className="ch4-dp-colhead">{c}</span>)}
          {DOT_ROWS.map((row, r) => (
            <React.Fragment key={row.label}>
              <span className="ch4-dp-rowhead">{row.label}</span>
              {row.vals.map((v, c) => {
                const on = sel?.r === r && sel?.c === c;
                return (
                  <button key={c} type="button" role="gridcell" aria-pressed={on}
                    aria-label={`${row.label} ${DOT_COLS[c]}: ${v} percent`}
                    className={"ch4-dot" + (on ? " on" : "")}
                    style={{ ["--s" as string]: 0.45 + (v / max) * 0.75 }}
                    onClick={() => setSel(on ? null : { r, c })}>
                    <span />
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <p className="ch4-readout" aria-live="polite">
          {sel ? `${DOT_ROWS[sel.r].label} in ${DOT_COLS[sel.c]}: ${DOT_ROWS[sel.r].vals[sel.c]}%` : "Tap a dot for its value."}
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Range area chart ============ */

const RANGE_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const RANGE_LO = [4, 6, 9, 13, 17, 21, 24, 23];
const RANGE_HI = [14, 16, 21, 26, 31, 34, 36, 35];

export function RangeAreaChart() {
  const [hover, setHover] = React.useState<number | null>(null);
  const W = 100, H = 46, maxV = 40;
  const x = (i: number) => (i / (RANGE_MONTHS.length - 1)) * W;
  const y = (v: number) => H - (v / maxV) * H;
  const top = RANGE_HI.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const bot = RANGE_LO.map((v, i) => `${x(i)},${y(v)}`).reverse().join(" ");
  return (
    <div className="ch4-stage">
      <div className="ch4-card">
        <header>
          <h3>Temperature band</h3>
          <span className="ch4-muted">daily lo-hi, deg C</span>
        </header>
        <div className="ch4-rangechart">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
            <polygon points={`${top} ${bot}`} className="ch4-band" />
            <polyline points={top} className="ch4-edge" />
            <polyline points={[...RANGE_LO.map((v, i) => `${x(i)},${y(v)}`)].join(" ")} className="ch4-edge lo" />
          </svg>
          <div className="ch4-hitrow">
            {RANGE_MONTHS.map((m, i) => (
              <button key={m} type="button" aria-label={`${m}: low ${RANGE_LO[i]}, high ${RANGE_HI[i]}`}
                aria-pressed={hover === i} onClick={() => setHover(hover === i ? null : i)}>
                <span className="ch4-hitlabel">{m}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="ch4-readout" aria-live="polite">
          {hover === null ? "Tap a month for its range." : `${RANGE_MONTHS[hover]}: ${RANGE_LO[hover]} to ${RANGE_HI[hover]} deg C, spread ${RANGE_HI[hover] - RANGE_LO[hover]}.`}
        </p>
      </div>
    </div>
  );
}

/* ============ 03 Scatter quadrant chart ============ */

const QUAD_POINTS = [
  { x: 22, y: 71, n: "Alpha" }, { x: 68, y: 82, n: "Bolt" }, { x: 81, y: 34, n: "Core" },
  { x: 35, y: 28, n: "Drift" }, { x: 55, y: 60, n: "Echo" }, { x: 15, y: 40, n: "Flux" },
  { x: 74, y: 58, n: "Grove" }, { x: 44, y: 85, n: "Halo" }, { x: 90, y: 74, n: "Ion" },
];
const QUADS = ["Focus", "Keep", "Watch", "Drop"];

export function ScatterQuadrantChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  const p = QUAD_POINTS.find((q) => q.n === sel);
  const quad = p ? (p.x >= 50 ? (p.y >= 50 ? "Keep" : "Watch") : (p.y >= 50 ? "Focus" : "Drop")) : null;
  return (
    <div className="ch4-stage">
      <div className="ch4-card">
        <header>
          <h3>Effort vs impact</h3>
          <span className="ch4-muted">9 bets</span>
        </header>
        <div className="ch4-quad" role="img" aria-label="Scatter plot of nine bets across four quadrants">
          <span className="ch4-quad-lbl tl">{QUADS[0]}</span>
          <span className="ch4-quad-lbl tr">{QUADS[1]}</span>
          <span className="ch4-quad-lbl bl">{QUADS[3]}</span>
          <span className="ch4-quad-lbl br">{QUADS[2]}</span>
          {QUAD_POINTS.map((q) => (
            <button key={q.n} type="button" aria-pressed={sel === q.n}
              aria-label={`${q.n}: effort ${q.x}, impact ${q.y}`}
              className={"ch4-qp" + (sel === q.n ? " on" : "")}
              style={{ left: q.x + "%", bottom: q.y + "%" }}
              onClick={() => setSel(sel === q.n ? null : q.n)} />
          ))}
        </div>
        <p className="ch4-readout" aria-live="polite">
          {p ? `${p.n}: effort ${p.x}, impact ${p.y} - ${quad}.` : "Tap a point to read it."}
        </p>
      </div>
    </div>
  );
}
