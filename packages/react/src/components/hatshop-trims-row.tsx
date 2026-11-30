"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopTrimsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Trims in stock by kind. */
  trims: HatshopTrim[];
}

export interface HatshopTrim {
  id: string;
  /** Trim as written. */
  label: string;
  /** Pieces in stock. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A trims row. A ruled list with a dotted leader from each kind to its count, and a line in words (Trims 3 kinds, 27 in all). Counts are props from the desk, nothing is advised. */
const HatshopTrimsRow = React.forwardRef<HTMLDivElement, HatshopTrimsRowProps>(({ trims, className, ...props }, ref) => {
  const total = trims.reduce((a, t) => a + t.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{trims.map((t) => (<li key={t.id} className="flex items-baseline gap-1 text-xs font-semibold text-foreground"><span>{t.label}</span><span className="flex-1 border-b-2 border-dotted border-foreground" /><span className="font-bold tabular-nums">{t.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Trims ${plural(trims.length, "kind")}, ${total} in all`}</p>
    </div>
  );
});
HatshopTrimsRow.displayName = "HatshopTrimsRow";

export { HatshopTrimsRow };
