"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearLoanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Loan aid model as written. */
  model: string;
  /** Serial or tag as written. */
  serial: string;
  /** Date lent as written. */
  lentOn: string;
  /** Date due back as written. */
  dueOn: string;
  /** Whole days until it is due back, from the parent. Negative means overdue. */
  daysLeft: number;
  /** Controlled returned state. */
  returned?: boolean;
  /** Initial returned state when uncontrolled. */
  defaultReturned?: boolean;
  /** Called with the new returned state. */
  onReturnedChange?: (returned: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A loan aid row. Model and tag, lent and due dates, a state in words (On loan, 12 days left, Due back in 2 days, Due back today, Overdue by 3 days, Returned) with a frame from the plain, warning, destructive and success tokens, and a Returned toggle. The parent supplies the days. */
const HearLoanRow = React.forwardRef<HTMLDivElement, HearLoanRowProps>(({ model, serial, lentOn, dueOn, daysLeft, returned, defaultReturned = false, onReturnedChange, className, ...props }, ref) => {
  const [r, flip] = useSwitch(returned, defaultReturned, onReturnedChange);
  const tone = r ? "success" : daysLeft < 0 ? "destructive" : daysLeft <= 3 ? "warning" : "plain";
  const word = r ? "Returned" : daysLeft < 0 ? `Overdue by ${plural(-daysLeft, "day")}` : daysLeft === 0 ? "Due back today" : daysLeft <= 3 ? `Due back in ${plural(daysLeft, "day")}` : `On loan, ${plural(daysLeft, "day")} left`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{model}</p><p className="text-xs text-muted-foreground">Tag {serial}</p><p className="text-xs text-muted-foreground">Lent {lentOn}, due {dueOn}</p></div>
        <button type="button" aria-pressed={r} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{r && <span aria-hidden className="mr-1 inline-block align-middle"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></span>}Returned</button>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
HearLoanRow.displayName = "HearLoanRow";

export { HearLoanRow };
