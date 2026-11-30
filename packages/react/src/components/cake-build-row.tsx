"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CakeBuild { tiers: 1 | 2 | 3; flavor: string; servings: number }

export interface CakeBuildRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Cake name. */
  cake: string;
  value?: CakeBuild;
  defaultValue?: CakeBuild;
  onValueChange?: (value: CakeBuild) => void;
  /** Flavor choices. */
  flavors?: readonly string[];
  /** Price per serving. */
  perServing: number;
  currency?: string;
}

/** A pre-order cake customizer row. Tiers are radio chips, flavor is a list of radio rows with a tick, servings step by two with minus and plus buttons, and a line works out the price. */
const CakeBuildRow = React.forwardRef<HTMLDivElement, CakeBuildRowProps>(({ cake, value, defaultValue, onValueChange, flavors = ["Vanilla bean", "Dark chocolate", "Lemon curd"], perServing, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<CakeBuild>(defaultValue ?? { tiers: 1, flavor: flavors[0], servings: 12 });
  const v = value ?? inner;
  const set = (p: Partial<CakeBuild>) => { const n = { ...v, ...p }; if (value === undefined) setInner(n); onValueChange?.(n); };
  const chip = (on: boolean) => cn("inline-flex min-h-9 items-center gap-1 rounded-md border-2 px-3 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground hover:bg-muted");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-base font-semibold text-foreground">{cake}</p>
      <div role="radiogroup" aria-label="Tiers" className="mt-3 flex gap-2">
        {([1, 2, 3] as const).map((t) => <button key={t} type="button" role="radio" aria-checked={v.tiers === t} onClick={() => set({ tiers: t })} className={chip(v.tiers === t)}>{v.tiers === t && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{t === 1 ? "1 tier" : `${t} tiers`}</button>)}
      </div>
      <div role="radiogroup" aria-label="Flavor" className="mt-3 flex flex-col gap-1.5">
        {flavors.map((f) => <button key={f} type="button" role="radio" aria-checked={v.flavor === f} onClick={() => set({ flavor: f })} className={cn("flex min-h-10 items-center gap-2 rounded-md border-2 px-3 text-left text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v.flavor === f ? "border-foreground bg-card text-foreground" : "border-border text-foreground hover:bg-muted")}><span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-full border-2 border-foreground", v.flavor === f && "bg-foreground")}>{v.flavor === f && <span className="h-1.5 w-1.5 rounded-full bg-background" />}</span>{f}</button>)}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-sm font-semibold text-foreground">Servings</span>
        <button type="button" aria-label="Fewer servings" disabled={v.servings <= 6} onClick={() => set({ servings: v.servings - 2 })} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent h-9 w-9 px-0">-</button>
        <span aria-live="polite" className="w-8 text-center text-base font-semibold tabular-nums text-foreground">{v.servings}</span>
        <button type="button" aria-label="More servings" disabled={v.servings >= 60} onClick={() => set({ servings: v.servings + 2 })} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent h-9 w-9 px-0">+</button>
      </div>
      <p className="mt-3 border-t border-border pt-2 text-sm text-foreground">{v.tiers === 1 ? "1 tier" : `${v.tiers} tiers`}, {v.flavor.toLowerCase()}, serves {v.servings}. Total {currency}{(v.servings * perServing * (1 + (v.tiers - 1) * 0.15)).toFixed(2)}</p>
    </div>
  );
});
CakeBuildRow.displayName = "CakeBuildRow";

export { CakeBuildRow };
