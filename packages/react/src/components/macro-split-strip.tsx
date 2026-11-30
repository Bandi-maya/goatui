"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MacroSplitStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grams of each macro. */
  protein: number;
  carbs: number;
  fat: number;
  /** Target share of calories per macro, in percent. Draws a tick on the strip. */
  target?: { protein: number; carbs: number; fat: number };
}

const KCAL = { protein: 4, carbs: 4, fat: 9 };
const ROWS = [{ id: "protein", label: "Protein", short: "P", fill: "bg-foreground" }, { id: "carbs", label: "Carbs", short: "C", fill: "bg-foreground/55" }, { id: "fat", label: "Fat", short: "F", fill: "bg-foreground/20" }] as const;

/** The split of calories between protein, carbs and fat as one strip. Each segment has its letter, the legend gives grams and percent, and a target adds a tick and a plain sentence about the gap. */
const MacroSplitStrip = React.forwardRef<HTMLDivElement, MacroSplitStripProps>(({ protein, carbs, fat, target, className, ...props }, ref) => {
  const g = { protein, carbs, fat }, kcal = { protein: protein * KCAL.protein, carbs: carbs * KCAL.carbs, fat: fat * KCAL.fat }, total = kcal.protein + kcal.carbs + kcal.fat || 1;
  const pct = { protein: Math.round((kcal.protein / total) * 100), carbs: Math.round((kcal.carbs / total) * 100), fat: Math.round((kcal.fat / total) * 100) };
  const off = target ? ROWS.map((r) => ({ r, d: pct[r.id] - target[r.id] })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0] : null;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Macro split<span className="ml-2 text-xs font-normal text-muted-foreground">{Math.round(total)} kcal</span></p>
      <div role="img" aria-label={ROWS.map((r) => `${r.label} ${g[r.id]} grams, ${pct[r.id]} percent`).join(". ")} className="relative mt-2 flex h-9 overflow-hidden rounded-md border border-foreground">
        {ROWS.map((r) => <span key={r.id} style={{ flexGrow: kcal[r.id] }} className={cn("flex items-center justify-center border-r border-foreground text-xs font-bold last:border-r-0", r.fill, r.id === "protein" ? "text-background" : "text-foreground")}>{pct[r.id] >= 8 ? r.short : ""}</span>)}
      </div>
      {target && <div aria-hidden className="relative h-2">{[target.protein, target.protein + target.carbs].map((t, i) => <span key={i} style={{ left: `${t}%` }} className="absolute top-0 h-2 border-l-2 border-foreground" />)}</div>}
      <ul className="mt-2 grid grid-cols-3 gap-2">{ROWS.map((r) => <li key={r.id} className="text-xs text-foreground"><span className="flex items-center gap-1.5"><span aria-hidden className={cn("h-3 w-3 shrink-0 rounded-[2px] border border-foreground", r.fill)} />{r.label}</span><span className="block text-base font-semibold tabular-nums">{g[r.id]} g</span><span className="tabular-nums text-muted-foreground">{pct[r.id]}%{target ? `, target ${target[r.id]}%` : ""}</span></li>)}</ul>
      {off && <p className="mt-2 text-xs text-foreground">{Math.abs(off.d) < 3 ? "Close to your target split." : `${off.r.label} is ${Math.abs(off.d)} points ${off.d > 0 ? "over" : "under"} target.`}</p>}
    </div>
  );
});
MacroSplitStrip.displayName = "MacroSplitStrip";

export { MacroSplitStrip };
