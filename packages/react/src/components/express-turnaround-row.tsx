"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TurnaroundOption {
  id: string;
  label: string;
  ready: string;
  fee: number;
}

export interface ExpressTurnaroundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Options, usually standard first. */
  options: TurnaroundOption[];
  /** Currency symbol. */
  currency?: string;
  /** Controlled selected option id. */
  selected?: string;
  /** Initial selected option id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the option id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

/** An express turnaround option row. A radio group of options, each with its label, ready time and fee in words (No fee, +5.00), Selected with a mark. Controlled or uncontrolled, arrow keys move the choice. */
const ExpressTurnaroundRow = React.forwardRef<HTMLDivElement, ExpressTurnaroundRowProps>(({ options, currency = "", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); onSelectedChange?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = options[(i + step + options.length) % options.length];
    pick(n.id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${n.id}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Turnaround" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {options.map((o, i) => {
        const on = o.id === cur;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-id={o.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{o.label}</span><span className="block text-xs text-muted-foreground">Ready {o.ready}, {o.fee > 0 ? `+${currency}${o.fee.toFixed(2)}` : "No fee"}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
ExpressTurnaroundRow.displayName = "ExpressTurnaroundRow";

export { ExpressTurnaroundRow };
