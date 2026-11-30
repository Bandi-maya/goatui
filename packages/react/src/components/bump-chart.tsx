"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg, toneCycle, toneStroke, type ChartTone } from "./chart-utils";

export interface BumpTeam {
  name: string;
  /** Rank per round, 1 = top. */
  ranks: number[];
  tone?: ChartTone;
}

const DEFAULT_TEAMS: BumpTeam[] = [
  { name: "MI", ranks: [3, 1, 2, 1, 2, 1] },
  { name: "CSK", ranks: [1, 2, 1, 3, 1, 2], tone: "warning" },
  { name: "RCB", ranks: [4, 5, 3, 2, 3, 3], tone: "destructive" },
  { name: "KKR", ranks: [2, 3, 4, 4, 4, 5], tone: "success" },
  { name: "DC", ranks: [5, 4, 5, 5, 5, 4], tone: "muted" },
];

export interface BumpChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  teams?: BumpTeam[];
  /** Round captions, e.g. ["R1", ...]. Defaults to R1..Rn. */
  rounds?: string[];
  "aria-label": string;
}

/** League ranks over rounds: lines cross as places swap; tap a team to trace it. */
const BumpChart = React.forwardRef<HTMLDivElement, BumpChartProps>(
  ({ teams = DEFAULT_TEAMS, rounds, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<number | null>(null);
    const nRounds = Math.max(...teams.map((t) => t.ranks.length));
    const nRanks = Math.max(...teams.flatMap((t) => t.ranks));
    const labels = rounds ?? Array.from({ length: nRounds }, (_, i) => `R${i + 1}`);
    const PAD_L = 30, PAD_R = 30, W = 320, TOP = 26, ROW = 32;
    const H = TOP + nRanks * ROW;
    const x = (i: number) => PAD_L + (i * (W - PAD_L - PAD_R)) / Math.max(1, nRounds - 1);
    const y = (rank: number) => TOP + (rank - 1) * ROW;
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
          {Array.from({ length: nRanks }, (_, r) => (
            <g key={r}>
              <line x1={PAD_L - 8} x2={W - PAD_R + 8} y1={y(r + 1)} y2={y(r + 1)} className="stroke-border" />
              <text x={12} y={y(r + 1) + 3.5} className="fill-muted-foreground text-[10px]">{r + 1}</text>
            </g>
          ))}
          {teams.map((t, ti) => {
            const dim = sel !== null && sel !== ti;
            const tone = t.tone ?? toneCycle[ti % toneCycle.length];
            const pts = t.ranks.map((r, i) => `${x(i)},${y(r)}`).join(" ");
            return (
              <g key={t.name} className={cn("transition-opacity motion-reduce:transition-none", dim && "opacity-25")}>
                <polyline points={pts} fill="none" strokeWidth={sel === ti ? 3 : 2.2} strokeLinejoin="round" strokeLinecap="round" className={toneStroke[tone]} />
                {t.ranks.map((r, i) => (
                  <circle key={i} cx={x(i)} cy={y(r)} r={sel === ti ? 3.4 : 2.6} className={toneStroke[tone].replace("stroke-", "fill-")} />
                ))}
                {[0, t.ranks.length - 1].map((i) => (
                  <g key={i}>
                    <circle cx={x(i)} cy={y(t.ranks[i])} r={7.5} className={toneStroke[tone].replace("stroke-", "fill-")} />
                    <text x={x(i)} y={y(t.ranks[i]) + 3} textAnchor="middle" className="fill-primary-foreground text-[8px] font-bold">
                      {t.ranks[i]}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
          {labels.map((l, i) => (
            <text key={l + i} x={x(i)} y={H - 8} textAnchor="middle" className="fill-muted-foreground text-[10px]">{l}</text>
          ))}
        </svg>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Trace a team">
          {teams.map((t, i) => {
            const tone = t.tone ?? toneCycle[i % toneCycle.length];
            return (
              <button
                key={t.name}
                type="button"
                aria-pressed={sel === i}
                onClick={() => setSel(sel === i ? null : i)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 transition-colors",
                  sel === i && "bg-accent ring-2 ring-ring"
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", toneBg[tone])} />
                {t.name}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel === null
            ? "Tap a team to trace its line."
            : `${teams[sel].name}: ${labels[0]} rank ${teams[sel].ranks[0]}, now rank ${teams[sel].ranks[teams[sel].ranks.length - 1]}.`}
        </p>
      </div>
    );
  }
);
BumpChart.displayName = "BumpChart";

export { BumpChart };
