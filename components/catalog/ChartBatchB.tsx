"use client";

import * as React from "react";
import "./ChartBatchB.css";

/* ================================================================
   ChartBatchB - 10 interactive SVG charts for GOAT UI.
   No chart library: hand-drawn SVG, pointer tooltips, legend
   toggles. All colours from the site theme variables.
   ================================================================ */

const fmt = (n: number) => n.toLocaleString("en-IN");

/* ============ 01 Line chart with crosshair and legend ============ */

const L1 = [42, 48, 45, 58, 63, 59, 71, 76, 72, 84, 91, 88];
const L2 = [30, 35, 40, 38, 46, 52, 49, 58, 61, 57, 66, 72];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function pathFor(vals: number[], w: number, h: number, pad: number): string {
  const max = Math.max(...vals) * 1.1;
  const step = (w - pad * 2) / (vals.length - 1);
  return vals.map((v, i) => `${i ? "L" : "M"}${(pad + i * step).toFixed(1)},${(h - pad - (v / max) * (h - pad * 2)).toFixed(1)}`).join(" ");
}

export function LineCrosshairChart() {
  const [on, setOn] = React.useState([true, true]);
  const [idx, setIdx] = React.useState<number | null>(null);
  const W = 560, H = 240, P = 28;
  const ref = React.useRef<SVGSVGElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width) * W;
    const step = (W - P * 2) / (L1.length - 1);
    setIdx(Math.max(0, Math.min(L1.length - 1, Math.round((x - P) / step))));
  };
  const series = [
    { name: "This year", vals: L1, cls: "s1" },
    { name: "Last year", vals: L2, cls: "s2" },
  ];
  return (
    <div className="ch2-stage">
      <div className="ch2-card wide">
        <header><h3>Revenue trend</h3>
          <div className="ch2-legend">
            {series.map((s, i) => (
              <button key={s.name} type="button" className={on[i] ? "" : "off"} aria-pressed={on[i]}
                onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}>
                <i className={s.cls} />{s.name}
              </button>
            ))}
          </div>
        </header>
        <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="ch2-svg" onPointerMove={move} onPointerLeave={() => setIdx(null)}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - P * 2)} y2={H - P - f * (H - P * 2)} className="ch2-grid" />
          ))}
          {series.map((s, i) => on[i] && (
            <path key={s.name} d={pathFor(s.vals, W, H, P)} className={"ch2-line " + s.cls} />
          ))}
          {idx !== null && (
            <g>
              <line x1={P + idx * ((W - P * 2) / 11)} x2={P + idx * ((W - P * 2) / 11)} y1={P} y2={H - P} className="ch2-cross" />
              {series.map((s, i) => on[i] && (
                <circle key={s.name} cx={P + idx * ((W - P * 2) / 11)}
                  cy={H - P - (s.vals[idx] / (Math.max(...s.vals) * 1.1)) * (H - P * 2)} r="4.5" className={"ch2-pt " + s.cls} />
              ))}
            </g>
          )}
          {MONTHS.map((m, i) => (i % 2 === 0) && (
            <text key={m} x={P + i * ((W - P * 2) / 11)} y={H - 8} className="ch2-axis">{m}</text>
          ))}
        </svg>
        <p className="ch2-readout" aria-live="polite">
          {idx === null ? "Hover the chart for exact values." :
            MONTHS[idx] + " · " + series.filter((_, i) => on[i]).map((s) => s.name + " ₹" + fmt(s.vals[idx] * 1000)).join(" · ")}
        </p>
      </div>
    </div>
  );
}

/* ============ 02 Ranked bar list with sort ============ */

const RANK0 = [
  { name: "Search ads", v: 4820 },
  { name: "Referrals", v: 3610 },
  { name: "Social", v: 2940 },
  { name: "Email", v: 1730 },
  { name: "Direct", v: 1210 },
];

export function BarListRank() {
  const [sortV, setSortV] = React.useState(true);
  const [sel, setSel] = React.useState<string | null>(null);
  const rows = [...RANK0].sort((a, b) => (sortV ? b.v - a.v : a.name.localeCompare(b.name)));
  const max = Math.max(...RANK0.map((r) => r.v));
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Traffic sources</h3>
          <button type="button" className="ch2-chipbtn" onClick={() => setSortV((s) => !s)}>
            Sort: {sortV ? "value" : "A–Z"}
          </button>
        </header>
        <ul className="ch2-barlist">
          {rows.map((r) => (
            <li key={r.name}>
              <button type="button" className={sel === r.name ? "on" : ""} aria-pressed={sel === r.name}
                onClick={() => setSel((s) => (s === r.name ? null : r.name))}>
                <span className="n">{r.name}</span>
                <span className="track"><i style={{ width: (r.v / max) * 100 + "%" }} /></span>
                <span className="v">{fmt(r.v)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="ch2-readout" aria-live="polite">{sel ? `${sel}: ${fmt(RANK0.find((r) => r.name === sel)!.v)} visits` : "Tap a row to pin it."}</p>
      </div>
    </div>
  );
}

/* ============ 03 Uptime tracker ============ */

const DAYS = Array.from({ length: 60 }, (_, i) => (i === 12 || i === 37 ? "down" : [4, 19, 26, 44, 51].includes(i) ? "degraded" : "up"));

export function TrackerUptime() {
  const [hov, setHov] = React.useState<number | null>(null);
  const up = DAYS.filter((d) => d === "up").length;
  const dayLabel = (i: number) => {
    const d = new Date(Date.now() - (DAYS.length - 1 - i) * 864e5);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>API uptime</h3><b className="ch2-pct">{(up / DAYS.length * 100).toFixed(1)}%</b></header>
        <div className="ch2-track" role="img" aria-label={`${up} of ${DAYS.length} days fully up`}>
          {DAYS.map((d, i) => (
            <button key={i} type="button" className={"cell " + d} aria-label={dayLabel(i) + ": " + d}
              onPointerEnter={() => setHov(i)} onFocus={() => setHov(i)} onPointerLeave={() => setHov(null)} />
          ))}
        </div>
        <p className="ch2-readout" aria-live="polite">
          {hov === null ? "Last 60 days. Hover a cell." : `${dayLabel(hov)} — ${DAYS[hov] === "up" ? "All systems normal" : DAYS[hov] === "degraded" ? "Elevated errors (42 min)" : "Outage (1 h 12 min)"}`}
        </p>
        <div className="ch2-legend static">
          <span><i className="up" />Up</span><span><i className="degraded" />Degraded</span><span><i className="down" />Down</span>
        </div>
      </div>
    </div>
  );
}

/* ============ 04 Category marker bar ============ */

export function CategoryMarkerBar() {
  const [val, setVal] = React.useState(68);
  const zones = [
    { to: 40, cls: "z1", label: "Low" },
    { to: 75, cls: "z2", label: "Healthy" },
    { to: 100, cls: "z3", label: "High" },
  ];
  let from = 0;
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Inventory level</h3><b className="ch2-pct">{val}%</b></header>
        <div className="ch2-catbar" role="slider" aria-valuemin={0} aria-valuemax={100} aria-valuenow={val}
          tabIndex={0} aria-label="Inventory level"
          onKeyDown={(e) => { if (e.key === "ArrowRight") setVal((v) => Math.min(100, v + 2)); if (e.key === "ArrowLeft") setVal((v) => Math.max(0, v - 2)); }}
          onPointerDown={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const set = (cx: number) => setVal(Math.round(Math.max(0, Math.min(1, (cx - r.left) / r.width)) * 100));
            set(e.clientX);
            const mv = (ev: PointerEvent) => set(ev.clientX);
            const upFn = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", upFn); };
            window.addEventListener("pointermove", mv);
            window.addEventListener("pointerup", upFn);
          }}>
          {zones.map((z) => { const w = z.to - from; const f = from; from = z.to; return <i key={z.cls} className={z.cls} style={{ left: f + "%", width: w + "%" }} />; })}
          <span className="ch2-marker" style={{ left: val + "%" }} />
        </div>
        <div className="ch2-catlabels">
          <span>Low</span><span>Healthy</span><span>High</span>
        </div>
        <p className="ch2-readout" aria-live="polite">
          {val < 40 ? "Restock soon - below the healthy band." : val <= 75 ? "Stock level is healthy." : "Overstocked - hold new orders."}
        </p>
      </div>
    </div>
  );
}

/* ============ 05 Combo bars and line ============ */

const COMBO = [
  { m: "Jul", rev: 42, margin: 22 }, { m: "Aug", rev: 55, margin: 27 }, { m: "Sep", rev: 48, margin: 24 },
  { m: "Oct", rev: 67, margin: 31 }, { m: "Nov", rev: 74, margin: 29 }, { m: "Dec", rev: 89, margin: 36 },
];

export function ComboBarsLine() {
  const [hov, setHov] = React.useState<number | null>(null);
  const W = 560, H = 230, P = 30;
  const bw = 34;
  const step = (W - P * 2) / COMBO.length;
  const maxR = 100, maxM = 40;
  const pts = COMBO.map((c, i) => `${(P + i * step + step / 2).toFixed(1)},${(H - P - (c.margin / maxM) * (H - P * 2)).toFixed(1)}`).join(" ");
  return (
    <div className="ch2-stage">
      <div className="ch2-card wide">
        <header><h3>Revenue vs margin</h3>
          <div className="ch2-legend static"><span><i className="s1 sq" />Revenue (₹k)</span><span><i className="s3" />Margin %</span></div>
        </header>
        <svg viewBox={`0 0 ${W} ${H}`} className="ch2-svg">
          {[0.33, 0.66].map((f) => <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - P * 2)} y2={H - P - f * (H - P * 2)} className="ch2-grid" />)}
          {COMBO.map((c, i) => (
            <g key={c.m} onPointerEnter={() => setHov(i)} onPointerLeave={() => setHov(null)}>
              <rect x={P + i * step + (step - bw) / 2} width={bw}
                y={H - P - (c.rev / maxR) * (H - P * 2)} height={(c.rev / maxR) * (H - P * 2)}
                rx="5" className={"ch2-bar" + (hov === i ? " hov" : "")} />
              <text x={P + i * step + step / 2} y={H - 8} className="ch2-axis">{c.m}</text>
            </g>
          ))}
          <polyline points={pts} className="ch2-line s3" />
          {COMBO.map((c, i) => (
            <circle key={c.m} cx={P + i * step + step / 2} cy={H - P - (c.margin / maxM) * (H - P * 2)} r="4" className="ch2-pt s3" />
          ))}
        </svg>
        <p className="ch2-readout" aria-live="polite">
          {hov === null ? "Hover a month." : `${COMBO[hov].m}: revenue ₹${fmt(COMBO[hov].rev * 1000)}, margin ${COMBO[hov].margin}%`}
        </p>
      </div>
    </div>
  );
}

/* ============ 06 Sunburst ============ */

const SUN = [
  { name: "Product", v: 46, kids: [{ name: "Hardware", v: 26 }, { name: "Software", v: 20 }] },
  { name: "Services", v: 32, kids: [{ name: "Support", v: 18 }, { name: "Cloud", v: 14 }] },
  { name: "Other", v: 22, kids: [{ name: "Licensing", v: 12 }, { name: "Ads", v: 10 }] },
];
const HUES = [217, 160, 38];

function arc(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number): string {
  const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r1, a0)} A${r1},${r1} 0 ${large} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 ${large} 0 ${p(r0, a0)} Z`;
}

export function SunburstChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  const total = SUN.reduce((s, x) => s + x.v, 0);
  let a = -Math.PI / 2;
  const C = 120, R0 = 34, R1 = 76, R2 = 112;
  const selItem = SUN.flatMap((s) => [s, ...s.kids]).find((x) => x.name === sel);
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Sales mix</h3><span className="ch2-muted">tap a segment</span></header>
        <svg viewBox="0 0 240 240" className="ch2-svg center">
          {SUN.map((s, si) => {
            const a0 = a; const a1 = a + (s.v / total) * Math.PI * 2; a = a1;
            const gap = 0.02;
            let ka = a0;
            return (
              <g key={s.name}>
                <path d={arc(C, C, R0 + 2, R1, a0 + gap, a1 - gap)}
                  className={"ch2-sun" + (sel === s.name ? " sel" : "")}
                  style={{ ["--h" as string]: HUES[si], opacity: sel && sel !== s.name && !s.kids.some((k) => k.name === sel) ? 0.35 : 1 }}
                  onClick={() => setSel((x) => (x === s.name ? null : s.name))} />
                {s.kids.map((k) => {
                  const k0 = ka; const k1 = ka + (k.v / total) * Math.PI * 2; ka = k1;
                  return (
                    <path key={k.name} d={arc(C, C, R1 + 4, R2, k0 + gap / 2, k1 - gap / 2)}
                      className={"ch2-sun kid" + (sel === k.name ? " sel" : "")}
                      style={{ ["--h" as string]: HUES[si], opacity: sel && sel !== k.name ? 0.35 : 1 }}
                      onClick={() => setSel((x) => (x === k.name ? null : k.name))} />
                  );
                })}
              </g>
            );
          })}
          <text x={C} y={C - 4} className="ch2-sunlabel">{selItem ? Math.round(selItem.v / total * 100) + "%" : "100%"}</text>
          <text x={C} y={C + 14} className="ch2-sunsub">{sel ? (sel.length > 9 ? sel.slice(0, 9) : sel) : "All"}</text>
        </svg>
      </div>
    </div>
  );
}

/* ============ 07 Diverging bars ============ */

const DIV = [
  { m: "Jul", v: 12 }, { m: "Aug", v: -8 }, { m: "Sep", v: 21 }, { m: "Oct", v: -4 }, { m: "Nov", v: 17 }, { m: "Dec", v: 29 },
];

export function DivergingBars() {
  const [hov, setHov] = React.useState<number | null>(null);
  const max = 32;
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Net cash flow</h3><span className="ch2-muted">₹k per month</span></header>
        <div className="ch2-div">
          <span className="zero" aria-hidden />
          {DIV.map((d, i) => (
            <div key={d.m} className="col" onPointerEnter={() => setHov(i)} onPointerLeave={() => setHov(null)}>
              <i className={(d.v >= 0 ? "pos" : "neg") + (hov === i ? " hov" : "")}
                style={{ height: Math.abs(d.v) / max * 100 + "%" }} />
              <span>{d.m}</span>
            </div>
          ))}
        </div>
        <p className="ch2-readout" aria-live="polite">
          {hov === null ? "Hover a month." : `${DIV[hov].m}: ${DIV[hov].v >= 0 ? "+" : "−"}₹${fmt(Math.abs(DIV[hov].v) * 1000)}`}
        </p>
      </div>
    </div>
  );
}

/* ============ 08 Bubble chart ============ */

const BUB = [
  { name: "Search", x: 30, y: 62, r: 26 }, { name: "Social", x: 58, y: 40, r: 20 },
  { name: "Email", x: 76, y: 66, r: 14 }, { name: "Ads", x: 44, y: 22, r: 17 }, { name: "Referral", x: 82, y: 30, r: 11 },
];

export function BubbleChart() {
  const [sel, setSel] = React.useState<string | null>(null);
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Campaign reach</h3><span className="ch2-muted">size = spend</span></header>
        <div className="ch2-bubblefield">
          {BUB.map((b, i) => (
            <button key={b.name} type="button" aria-pressed={sel === b.name}
              className={"ch2-bubble" + (sel === b.name ? " on" : "")}
              style={{ left: b.x + "%", top: b.y + "%", width: b.r * 2.4, height: b.r * 2.4, ["--h" as string]: [217, 160, 38, 200, 12][i], animationDelay: i * 0.35 + "s" }}
              onClick={() => setSel((s) => (s === b.name ? null : b.name))}>
              {b.name}
            </button>
          ))}
        </div>
        <p className="ch2-readout" aria-live="polite">{sel ? `${sel} selected - tap again to clear.` : "Tap a bubble."}</p>
      </div>
    </div>
  );
}

/* ============ 09 Lollipop chart ============ */

const POP = [
  { k: "Mon", v: 34 }, { k: "Tue", v: 52 }, { k: "Wed", v: 41 }, { k: "Thu", v: 66 }, { k: "Fri", v: 58 }, { k: "Sat", v: 80 }, { k: "Sun", v: 47 },
];

export function LollipopChart() {
  const [sel, setSel] = React.useState<number | null>(null);
  const max = 90;
  return (
    <div className="ch2-stage">
      <div className="ch2-card">
        <header><h3>Orders by day</h3><span className="ch2-muted">this week</span></header>
        <div className="ch2-loli">
          {POP.map((p, i) => (
            <button key={p.k} type="button" className={sel === i ? "on" : ""} aria-pressed={sel === i}
              aria-label={p.k + ": " + p.v + " orders"} onClick={() => setSel((s) => (s === i ? null : i))}>
              <span className="stem" style={{ height: (p.v / max) * 100 + "%" }}><i /></span>
              <span className="k">{p.k}</span>
            </button>
          ))}
        </div>
        <p className="ch2-readout" aria-live="polite">{sel === null ? "Tap a day." : `${POP[sel].k}: ${POP[sel].v} orders`}</p>
      </div>
    </div>
  );
}

/* ============ 10 Period compare area ============ */

const CUR7 = [22, 30, 26, 41, 38, 55, 49];
const PREV7 = [18, 24, 29, 25, 34, 31, 40];
const D7 = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

export function ComparePeriodChart() {
  const [days, setDays] = React.useState<7 | 30>(7);
  const scale = (a: number[]) => (days === 7 ? a : [...a, ...a, ...a, ...a, 50, 47].slice(0, 30));
  const cur = scale(CUR7), prev = scale(PREV7);
  const W = 560, H = 210, P = 26;
  const area = (vals: number[], close: boolean) => {
    const line = pathFor(vals, W, H, P);
    if (!close) return line;
    return line + ` L${W - P},${H - P} L${P},${H - P} Z`;
  };
  const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
  return (
    <div className="ch2-stage">
      <div className="ch2-card wide">
        <header><h3>Sessions</h3>
          <div className="ch2-legend">
            {([7, 30] as const).map((d) => (
              <button key={d} type="button" className={days === d ? "" : "off"} aria-pressed={days === d}
                onClick={() => setDays(d)}>{d}d</button>
            ))}
          </div>
        </header>
        <svg viewBox={`0 0 ${W} ${H}`} className="ch2-svg">
          <path d={area(prev, false)} className="ch2-line s2 dash" />
          <path d={area(cur, true)} className="ch2-areafill" />
          <path d={area(cur, false)} className="ch2-line s1" />
          {days === 7 && D7.map((d, i) => (
            <text key={d} x={P + i * ((W - P * 2) / 6)} y={H - 6} className="ch2-axis">{d}</text>
          ))}
        </svg>
        <p className="ch2-readout">
          Current {fmt(sum(cur) * 100)} vs previous {fmt(sum(prev) * 100)} sessions ({sum(cur) >= sum(prev) ? "+" : ""}{Math.round((sum(cur) / sum(prev) - 1) * 100)}%)
        </p>
      </div>
    </div>
  );
}
