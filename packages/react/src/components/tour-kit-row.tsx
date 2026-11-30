"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KitPiece {
  id: string;
  /** Item name, for example Helmet. */
  name: string;
  /** Hire fee. Zero reads Free hire. */
  fee: number;
  /** Size text, for example M. */
  size?: string;
  /** Whether it is hired at the start. */
  hired?: boolean;
}

export interface TourKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Helmet and kit on offer. */
  pieces: KitPiece[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Called with the item id and whether it is now hired. */
  onHireChange?: (id: string, hired: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A helmet and kit row. Each piece as a checkbox button with name, size and the hire fee, and Hire or Bring my own in words. A total line (Nothing hired, 2 items hired, $9.00). Items, sizes and fees are props. */
const TourKitRow = React.forwardRef<HTMLDivElement, TourKitRowProps>(({ pieces, currency = "$", onHireChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(pieces.map((p) => [p.id, !!p.hired])));
  const got = pieces.filter((p) => on[p.id]);
  const total = got.reduce((a, p) => a + p.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", got.length > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {pieces.map((p) => {
          const h = !!on[p.id];
          return <li key={p.id}><button type="button" role="checkbox" aria-checked={h} onClick={() => { setOn((o) => ({ ...o, [p.id]: !h })); onHireChange?.(p.id, !h); }} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", h ? "border-primary text-foreground" : "border-border")}>{h && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{p.name}{p.size ? `, size ${p.size}` : ""}, {p.fee === 0 ? "free hire" : money(p.fee, currency)}</span><span className="text-muted-foreground">{h ? "Hire" : "Bring my own"}</span></span>
          </button></li>;
        })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{got.length === 0 ? "Nothing hired" : `${got.length} ${got.length === 1 ? "item" : "items"} hired, ${money(total, currency)}`}</p>
    </div>
  );
});
TourKitRow.displayName = "TourKitRow";

export { TourKitRow };
