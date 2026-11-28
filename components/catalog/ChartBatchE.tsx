"use client";

import * as React from "react";
import "./ChartBatchE.css";

/* ================================================================
   ChartBatchE - 3 more chart components (batch 5).
   Theme variables only; phone-tight responsive; every control works.
   ================================================================ */

/* ============ 01 Treemap chart ============ */

const TREE_TILES = [
  { n: "Core", v: 42, h: 217 }, { n: "Search", v: 21, h: 190 }, { n: "Docs", v: 14, h: 160 },
  { n: "Mail", v: 10, h: 205 }, { n: "Media", v: 8, h: 175 }, { n: "Other", v: 5, h: 45 },
];

export function TreemapChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  const total = TREE_TILES.reduce((t, x) => t + x.v, 0);
  const cur = TREE_TILES.find((t) => t.n === sel);
  return (
    <div className="ch5-stage">
      <div className="ch5-card">
        <header>
          <h3>Storage by app</h3>
          <span className="ch5-muted">{total} GB</span>
        </header>
        <div className="ch5-treemap" role="group" aria-label="Treemap of storage by app">
          {TREE_TILES.map((t) => (
            <button key={t.n} type="button" aria-pressed={sel === t.n}
              aria-label={`${t.n}: ${t.v} GB, ${Math.round((t.v / total) * 100)} percent`}
              className={"ch5-tile" + (sel === t.n ? " on" : "")}
              style={{ flexGrow: t.v, ["--h" as string]: t.h }}
              onClick={() => setSel(sel === t.n ? null : t.n)}>
              <strong>{t.n}</strong>
              <span>{t.v} GB</span>
            </button>
          ))}
        </div>
        <p className="ch5-readout" aria-live="polite">
          {cur ? `${cur.n}: ${cur.v} GB - ${Math.round((cur.v / total) * 100)}% of total.` : "Tap a tile for its share."}
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Box plot chart ============ */

const BOXES = [
  { label: "Alpha", min: 12, q1: 24, med: 38, q3: 55, max: 72 },
  { label: "Beta", min: 20, q1: 34, med: 46, q3: 60, max: 84 },
  { label: "Gamma", min: 8, q1: 18, med: 30, q3: 44, max: 58 },
];

export function BoxPlotChart() {
  const [sel, setSel] = React.useState<number | null>(null);
  const MAXV = 90;
  const y = (v: number) => 100 - (v / MAXV) * 100;
  const cur = sel === null ? null : BOXES[sel];
  return (
    <div className="ch5-stage">
      <div className="ch5-card">
        <header>
          <h3>Score spread</h3>
          <span className="ch5-muted">3 cohorts</span>
        </header>
        <div className="ch5-boxplot" role="group" aria-label="Box plot of score spread per cohort">
          {BOXES.map((b, i) => (
            <button key={b.label} type="button" className="ch5-box" aria-pressed={sel === i}
              aria-label={`${b.label}: min ${b.min}, median ${b.med}, max ${b.max}`}
              onClick={() => setSel(sel === i ? null : i)}>
              <span className="ch5-whisker" style={{ top: y(b.max) + "%", bottom: 100 - y(b.min) + "%" }} />
              <span className="ch5-cap" style={{ bottom: 100 - y(b.max) + "%" }} />
              <span className="ch5-cap" style={{ bottom: 100 - y(b.min) + "%" }} />
              <span className="ch5-boxbody" style={{ top: y(b.q3) + "%", bottom: 100 - y(b.q1) + "%" }}>
                <span className="ch5-med" style={{ bottom: ((b.med - b.q1) / (b.q3 - b.q1)) * 100 + "%" }} />
              </span>
              <span className="ch5-boxlbl">{b.label}</span>
            </button>
          ))}
        </div>
        <p className="ch5-readout" aria-live="polite">
          {cur ? `${cur.label}: ${cur.min}-${cur.max}, median ${cur.med}, middle half ${cur.q1}-${cur.q3}.` : "Tap a cohort for its spread."}
        </p>
      </div>
    </div>
  );
}

/* ============ 03 Rose chart ============ */

const ROSE = [
  { n: "North", v: 34 }, { n: "East", v: 52 }, { n: "South", v: 27 },
  { n: "West", v: 44 }, { n: "Central", v: 19 },
];

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function wedge(cx: number, cy: number, r: number, a0: number, a1: number) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

export function RoseChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  const max = Math.max(...ROSE.map((r) => r.v));
  const span = 360 / ROSE.length;
  const cur = ROSE.find((r) => r.n === sel);
  return (
    <div className="ch5-stage">
      <div className="ch5-card">
        <header>
          <h3>Sales by region</h3>
          <span className="ch5-muted">in lakhs</span>
        </header>
        <svg viewBox="0 0 200 200" className="ch5-rose" role="group" aria-label="Rose chart of sales by region">
          {ROSE.map((r, i) => {
            const r0 = 12 + (r.v / max) * 78;
            return (
              <path key={r.n} d={wedge(100, 100, r0, i * span + 3, (i + 1) * span - 3)}
                className={"ch5-petal" + (sel === r.n ? " on" : "")}
                role="button" aria-pressed={sel === r.n} tabIndex={0}
                aria-label={`${r.n}: ${r.v} lakhs`}
                onClick={() => setSel(sel === r.n ? null : r.n)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSel(sel === r.n ? null : r.n); }} />
            );
          })}
        </svg>
        <p className="ch5-readout" aria-live="polite">
          {cur ? `${cur.n}: ₹${cur.v}L - ${Math.round((cur.v / max) * 100)}% of the best region.` : "Tap a petal for its region."}
        </p>
      </div>
    </div>
  );
}
