"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChampionIcon } from "@hugeicons/core-free-icons";
import "./ChartBatchF.css";

/* ================================================================
   ChartBatchF - chart components, batch 6.
   Theme variables only; phone-tight responsive; Hugeicons.
   ================================================================ */

/* ============ 01 Bump chart ============
   League ranks over six rounds: lines cross as clubs swap places,
   rank numbers sit at both ends, tapping a club traces its line. */

const ROUNDS = 6;
const TEAMS = [
  { n: "MI", c: "hsl(217 72% 55%)", ranks: [3, 1, 2, 1, 2, 1] },
  { n: "CSK", c: "hsl(45 82% 48%)", ranks: [1, 2, 1, 3, 1, 2] },
  { n: "RCB", c: "hsl(0 72% 55%)", ranks: [4, 5, 3, 2, 3, 3] },
  { n: "KKR", c: "hsl(152 60% 42%)", ranks: [2, 3, 4, 4, 4, 5] },
  { n: "DC", c: "hsl(199 80% 45%)", ranks: [5, 4, 5, 5, 5, 4] },
];

const PAD_L = 30;
const PAD_R = 30;
const W = 320;
const H = 196;
const TOP = 26;
const ROW = 32;

function x(i: number) {
  return PAD_L + (i * (W - PAD_L - PAD_R)) / (ROUNDS - 1);
}
function y(rank: number) {
  return TOP + (rank - 1) * ROW;
}

export function BumpChart() {
  const [sel, setSel] = React.useState<number | null>(null);
  return (
    <div className="ch8-stage">
      <div className="ch8-card">
        <div className="ch8-head">
          <HugeiconsIcon icon={ChampionIcon} size={18} className="ch8-ic" />
          <span className="ch8-title">Rank bumps</span>
          <span className="ch8-meta">5 clubs, {ROUNDS} rounds</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="ch8-svg" role="img" aria-label="Bump chart of club ranks over six rounds">
          {[1, 2, 3, 4, 5].map((r) => (
            <g key={r}>
              <line x1={PAD_L - 8} x2={W - PAD_R + 8} y1={y(r)} y2={y(r)} className="ch8-grid" />
              <text x={12} y={y(r) + 3.5} className="ch8-axis">{r}</text>
            </g>
          ))}
          {TEAMS.map((t, ti) => {
            const dim = sel !== null && sel !== ti;
            const pts = t.ranks.map((r, i) => `${x(i)},${y(r)}`).join(" ");
            return (
              <g key={t.n} className={`ch8-team ${dim ? "ch8-dim" : ""}`}>
                <polyline points={pts} fill="none" stroke={t.c} strokeWidth={sel === ti ? 3 : 2.2} strokeLinejoin="round" strokeLinecap="round" />
                {t.ranks.map((r, i) => (
                  <circle key={i} cx={x(i)} cy={y(r)} r={sel === ti ? 3.4 : 2.6} fill={t.c} />
                ))}
                <circle cx={x(0) - 0} cy={y(t.ranks[0])} r={7.5} className="ch8-enddot" fill={t.c} />
                <text x={x(0)} y={y(t.ranks[0]) + 3} className="ch8-endlbl">{t.ranks[0]}</text>
                <circle cx={x(ROUNDS - 1)} cy={y(t.ranks[ROUNDS - 1])} r={7.5} fill={t.c} />
                <text x={x(ROUNDS - 1)} y={y(t.ranks[ROUNDS - 1]) + 3} className="ch8-endlbl">{t.ranks[ROUNDS - 1]}</text>
              </g>
            );
          })}
          {Array.from({ length: ROUNDS }, (_, i) => (
            <text key={i} x={x(i)} y={H - 8} className="ch8-axis ch8-round">R{i + 1}</text>
          ))}
        </svg>
        <div className="ch8-legend" role="group" aria-label="Trace a club">
          {TEAMS.map((t, i) => (
            <button
              key={t.n}
              type="button"
              className={`ch8-chip ${sel === i ? "ch8-on" : ""}`}
              onClick={() => setSel(sel === i ? null : i)}
              aria-pressed={sel === i}
            >
              <i style={{ background: t.c }} /> {t.n}
            </button>
          ))}
        </div>
        <p className="ch8-hint" aria-live="polite">
          {sel === null ? "Tap a club to trace its line." : `${TEAMS[sel].n}: round 1 rank ${TEAMS[sel].ranks[0]}, now rank ${TEAMS[sel].ranks[ROUNDS - 1]}.`}
        </p>
      </div>
    </div>
  );
}
