"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlateLoadRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Total bar weight wanted. */
  target: number;
  /** Empty bar weight. */
  bar?: number;
  /** Plate sizes owned, any order. Each is used in pairs. */
  plates?: readonly number[];
  unit?: string;
}

const DEFAULT_PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];

/** Works out which plates go on each side of a barbell for a target weight, largest first. It draws the stack with a size label on every plate and says so in words when the target cannot be met exactly. */
const PlateLoadRow = React.forwardRef<HTMLDivElement, PlateLoadRowProps>(({ target, bar = 20, plates = DEFAULT_PLATES, unit = "kg", className, ...props }, ref) => {
  const sizes = [...plates].sort((a, b) => b - a);
  let side = Math.max(0, (target - bar) / 2);
  const stack: number[] = [];
  for (const p of sizes) while (side + 1e-9 >= p) { stack.push(p); side -= p; }
  const loaded = bar + stack.reduce((a, b) => a + b, 0) * 2;
  const exact = Math.abs(loaded - target) < 1e-6, counts = stack.reduce<[number, number][]>((m, p) => { const l = m[m.length - 1]; if (l && l[0] === p) l[1]++; else m.push([p, 1]); return m; }, []);
  const max = sizes[0] ?? 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{target} {unit} bar, {bar} {unit} empty</p>
      <div role="img" aria-label={stack.length ? `Each side: ${counts.map(([p, n]) => `${n} of ${p}`).join(", ")}` : "No plates"} className="mt-2 flex h-20 items-center">
        <span aria-hidden className="h-3 w-6 rounded-[2px] bg-muted-foreground" />
        {stack.map((p, i) => <span key={i} aria-hidden style={{ height: `${28 + (p / max) * 52}px` }} className="-ml-px flex w-6 items-center justify-center rounded-[3px] border border-background bg-foreground text-[10px] font-semibold text-background">{p}</span>)}
        <span aria-hidden className="h-3 flex-1 rounded-[2px] bg-muted-foreground" />
      </div>
      <p className="mt-1 text-sm text-foreground">{stack.length ? <>Each side: {counts.map(([p, n], i) => <span key={p}>{i > 0 && ", "}<span className="font-semibold">{n} x {p}</span></span>)}</> : "Just the bar."}</p>
      {!exact && <p className="mt-1 text-xs font-semibold text-foreground"><span aria-hidden>! </span>Closest you can load is {loaded} {unit}, {Math.abs(target - loaded).toFixed(2).replace(/\.?0+$/, "")} {unit} {loaded < target ? "under" : "over"}.</p>}
    </div>
  );
});
PlateLoadRow.displayName = "PlateLoadRow";

export { PlateLoadRow };
