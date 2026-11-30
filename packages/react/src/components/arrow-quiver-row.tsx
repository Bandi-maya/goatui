"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowQuiver {
  id: string;
  /** Quiver as written, for example Hip quiver. */
  name: string;
  /** Hire fee for one. */
  fee: number;
  /** Quivers left to hire. */
  left: number;
}

export interface ArrowQuiverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Quivers on offer. */
  quivers: ArrowQuiver[];
  /** Currency symbol. */
  currency?: string;
  /** Controlled counts hired, by quiver id. */
  counts?: Record<string, number>;
  /** Initial counts when uncontrolled. */
  defaultCounts?: Record<string, number>;
  /** Called with all counts when one changes. */
  onCountsChange?: (counts: Record<string, number>) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A quiver hire row. Each quiver with its fee and a minus and plus button around the count, each button switching off at zero or at the quivers left, and a line with the number hired and the total fee (2 quivers, $6.00, Nothing hired). Controlled or uncontrolled, quivers and fees are props, nothing is paid. */
const ArrowQuiverRow = React.forwardRef<HTMLDivElement, ArrowQuiverRowProps>(({ quivers, currency = "$", counts, defaultCounts, onCountsChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<Record<string, number>>(defaultCounts ?? {});
  const cur = counts ?? inner;
  const set = (id: string, n: number) => { const next = { ...cur, [id]: n }; if (counts === undefined) setInner(next); onCountsChange?.(next); };
  const n = quivers.reduce((a, q) => a + (cur[q.id] ?? 0), 0);
  const fee = quivers.reduce((a, q) => a + (cur[q.id] ?? 0) * q.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {quivers.map((q) => { const c = cur[q.id] ?? 0; return (
          <li key={q.id} className="flex items-center justify-between gap-2">
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{q.name}</span><span className="block text-xs text-muted-foreground">{money(q.fee, currency)} each, {q.left === 0 ? "none left" : `${q.left} left`}</span></span>
            <span className="flex items-center gap-2">
              <button type="button" aria-label={`Fewer ${q.name}`} disabled={c <= 0} onClick={() => set(q.id, c - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button>
              <span className="w-6 text-center text-sm font-semibold text-foreground" aria-label={`${q.name} hired`}>{c}</span>
              <button type="button" aria-label={`More ${q.name}`} disabled={c >= q.left} onClick={() => set(q.id, c + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button>
            </span>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? "Nothing hired" : `${plural(n, "quiver")}, ${money(fee, currency)}`}</p>
    </div>
  );
});
ArrowQuiverRow.displayName = "ArrowQuiverRow";

export { ArrowQuiverRow };
