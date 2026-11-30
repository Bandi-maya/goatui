"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairSpoolsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ribbon spools in stock by type. */
  types: TypewriterrepairSpool[];
}

export interface TypewriterrepairSpool {
  id: string;
  /** Type as written, such as Black. */
  label: string;
  /** Spools in stock. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A ribbon spools stock row. A stack of discs for each type with the count over it and the most stocked type solid, and a line in words (Spools 4 types, 19 in stock, most Black). Counts are props from the bench, display only, nothing is advised. */
const TypewriterrepairSpoolsRow = React.forwardRef<HTMLDivElement, TypewriterrepairSpoolsRowProps>(({ types, className, ...props }, ref) => {
  const top = Math.max(0, ...types.map((t) => t.count));
  const total = types.reduce((a, t) => a + t.count, 0);
  const most = types.find((t) => t.count === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{types.map((t) => (<li key={t.id} className="flex flex-1 flex-col items-center gap-1"><span>{t.count}</span><span className="flex min-h-[3rem] flex-col-reverse gap-0.5">{Array.from({ length: Math.min(t.count, 8) }, (_, i) => (<span key={i} className={cn("h-2 w-10 rounded-full border-2 border-foreground", t === most ? "bg-foreground" : "bg-card")} />))}</span><span>{t.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Spools none in stock" : `Spools ${plural(types.length, "type")}, ${total} in stock, most ${most.label}`}</p>
    </div>
  );
});
TypewriterrepairSpoolsRow.displayName = "TypewriterrepairSpoolsRow";

export { TypewriterrepairSpoolsRow };
