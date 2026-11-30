"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmDriedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dried bag counts by pack weight. */
  packs: FungifarmPack[];
}

export interface FungifarmPack {
  id: string;
  /** Pack weight as written. */
  label: string;
  /** Bags in stock. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A dried bags row. A small table with the pack weight, a count and a dash when none, and a line in words (Dried 12 bags, 25 g 7, 50 g 5). Counts are props from the desk, nothing is advised. */
const FungifarmDriedRow = React.forwardRef<HTMLDivElement, FungifarmDriedRowProps>(({ packs, className, ...props }, ref) => {
  const total = packs.reduce((a, p) => a + p.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <table aria-hidden className="w-full text-xs font-semibold text-foreground"><tbody>{packs.map((p) => (<tr key={p.id} className="border-b-2 border-border last:border-b-0"><th scope="row" className="py-1 text-left">{p.label}</th><td className="py-1 text-right font-bold tabular-nums">{p.count === 0 ? "none" : p.count}</td></tr>))}</tbody></table>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Dried ${plural(total, "bag")}, ${packs.map((p) => `${p.label} ${p.count}`).join(", ")}`}</p>
    </div>
  );
});
FungifarmDriedRow.displayName = "FungifarmDriedRow";

export { FungifarmDriedRow };
