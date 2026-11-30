"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MacroRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grams eaten. */
  protein: number;
  carbs: number;
  fat: number;
  /** Calorie goal for the day. */
  calorieGoal?: number;
}

/** Meal macros as a ring split into protein, carbs and fat by calories (4, 4 and 9 per gram), with total calories in the centre and each macro written in the legend. */
const MacroRing = React.forwardRef<HTMLDivElement, MacroRingProps>(({ protein, carbs, fat, calorieGoal, className, ...props }, ref) => {
  const kc = { protein: protein * 4, carbs: carbs * 4, fat: fat * 9 }, total = kc.protein + kc.carbs + kc.fat;
  const R = 40, C = 2 * Math.PI * R;
  const parts = [{ k: "protein", label: "Protein", g: protein, v: kc.protein, cls: "stroke-foreground", dash: "" }, { k: "carbs", label: "Carbs", g: carbs, v: kc.carbs, cls: "stroke-primary", dash: "" }, { k: "fat", label: "Fat", g: fat, v: kc.fat, cls: "stroke-muted-foreground", dash: "3 2" }];
  let off = 0;
  return (
    <div ref={ref} className={cn("flex items-center gap-4 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div role="img" aria-label={`${Math.round(total)} calories. ${parts.map((p) => `${p.label} ${p.g} grams`).join(", ")}`} className="relative h-28 w-28 shrink-0">
        <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90"><circle cx="50" cy="50" r={R} fill="none" strokeWidth="12" className="stroke-muted" />
          {total > 0 && parts.map((p) => { const len = (p.v / total) * C, o = off; off += len; return <circle key={p.k} cx="50" cy="50" r={R} fill="none" strokeWidth="12" className={p.cls} strokeDasharray={`${Math.max(len - 1.5, 0)} ${C}`} strokeDashoffset={-o} />; })}</svg>
        <span aria-hidden className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-semibold tabular-nums text-foreground">{Math.round(total)}</span><span className="text-[10px] text-muted-foreground">{calorieGoal ? `of ${calorieGoal} kcal` : "kcal"}</span></span>
      </div>
      <ul className="flex-1 space-y-1.5">{parts.map((p) => <li key={p.k} className="flex items-center gap-2 text-sm"><svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3"><rect width="12" height="12" rx="2" className={cn("fill-current", p.k === "protein" ? "text-foreground" : p.k === "carbs" ? "text-primary" : "text-muted-foreground")} /></svg><span className="flex-1 text-foreground">{p.label}</span><span className="tabular-nums text-foreground">{p.g} g</span><span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{total ? Math.round((p.v / total) * 100) : 0}%</span></li>)}</ul>
    </div>
  );
});
MacroRing.displayName = "MacroRing";

export { MacroRing };
