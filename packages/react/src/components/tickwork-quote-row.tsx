"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkQuoteLine {
  id: string;
  /** Line as written, for example Full service. */
  label: string;
  /** Price of the line. */
  price: number;
}

export interface TickworkQuoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines of the bench quote. */
  lines: TickworkQuoteLine[];
  /** Controlled ids of the approved lines. */
  approved?: string[];
  /** Initial ids of the approved lines when uncontrolled. */
  defaultApproved?: string[];
  /** Called with the approved ids when one changes. */
  onApprovedChange?: (ids: string[]) => void;
  /** Currency symbol. */
  currency?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A repair quote row. Each line as a checkbox button with its price and Approved or Not approved in words, and a line with the approved total (2 of 3 lines approved, $140.00). Controlled or uncontrolled. Prices are props from the bench, nothing is charged. */
const TickworkQuoteRow = React.forwardRef<HTMLDivElement, TickworkQuoteRowProps>(({ lines, approved, defaultApproved, onApprovedChange, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultApproved ?? []);
  const cur = approved ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (approved === undefined) setInner(next); onApprovedChange?.(next); };
  const yes = lines.filter((l) => cur.includes(l.id));
  const sum = yes.reduce((a, l) => a + l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="Quote lines" className="flex flex-col gap-2">
        {lines.map((l) => { const on = cur.includes(l.id); return (
          <button key={l.id} type="button" role="checkbox" aria-checked={on} onClick={() => flip(l.id)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-dashed border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{l.label}</span><span className="block text-xs text-muted-foreground">{money(l.price, currency)}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Approved</> : "Not approved"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{yes.length === 0 ? "No lines approved" : `${yes.length} of ${plural(lines.length, "line")} approved, ${money(sum, currency)}`}</p>
    </div>
  );
});
TickworkQuoteRow.displayName = "TickworkQuoteRow";

export { TickworkQuoteRow };
