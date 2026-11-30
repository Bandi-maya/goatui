"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkScoreRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Goals by period. */
  periods: IcerinkPeriod[];
  /** Home side name. Defaults to Home. */
  home?: string;
  /** Away side name. Defaults to Away. */
  away?: string;
}

export interface IcerinkPeriod {
  id: string;
  /** Period as written. */
  label: string;
  /** Goals for the home side. */
  homeGoals: number;
  /** Goals for the away side. */
  awayGoals: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A game score row. A small table with a column for each period and a total, one line for each side, and a line in words (Score Home 3, Away 2, 3 periods). Goals are props from the desk, display only. */
const IcerinkScoreRow = React.forwardRef<HTMLDivElement, IcerinkScoreRowProps>(({ periods, home = "Home", away = "Away", className, ...props }, ref) => {
  const h = periods.reduce((a, p) => a + p.homeGoals, 0);
  const aw = periods.reduce((a, p) => a + p.awayGoals, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <table aria-hidden className="w-full text-xs font-semibold tabular-nums text-foreground"><thead><tr><th className="text-left" />{periods.map((p) => (<th key={p.id} className="px-1">{p.label}</th>))}<th className="px-1">T</th></tr></thead><tbody><tr><td className="text-left font-bold">{home}</td>{periods.map((p) => (<td key={p.id} className="text-center">{p.homeGoals}</td>))}<td className="rounded-md bg-foreground text-center font-bold text-card">{h}</td></tr><tr><td className="text-left font-bold">{away}</td>{periods.map((p) => (<td key={p.id} className="text-center">{p.awayGoals}</td>))}<td className="rounded-md bg-foreground text-center font-bold text-card">{aw}</td></tr></tbody></table>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Score ${home} ${h}, ${away} ${aw}, ${plural(periods.length, "period")}`}</p>
    </div>
  );
});
IcerinkScoreRow.displayName = "IcerinkScoreRow";

export { IcerinkScoreRow };
