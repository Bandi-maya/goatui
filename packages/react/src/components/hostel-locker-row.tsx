"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelLockerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Locker number. */
  locker: string;
  /** Size text, for example Fits a 65 L bag. */
  size?: string;
  /** Padlock hire fee. Zero reads Free. */
  padlockFee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled padlock hire state. */
  hire?: boolean;
  /** Initial padlock hire state when uncontrolled. */
  defaultHire?: boolean;
  /** Called when padlock hire changes. */
  onHireChange?: (hire: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A locker and padlock row. The locker number in a bordered badge, its size, and a switch to hire a padlock with the fee. Written out as Padlock hired, $3.00 or Bring your own padlock. Controlled or uncontrolled. */
const HostelLockerRow = React.forwardRef<HTMLDivElement, HostelLockerRowProps>(({ locker, size, padlockFee, currency = "$", hire, defaultHire = false, onHireChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(hire, defaultHire, onHireChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 justify-start gap-3", on ? "border-primary" : "border-border")}>
        <span aria-hidden className="flex h-10 min-w-[2.5rem] items-center justify-center rounded-md border-2 border-foreground px-1 text-sm font-semibold text-foreground">{locker}</span>
        <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">Locker {locker}</span>{size && <span className="block text-xs text-muted-foreground">{size}</span>}<span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Padlock hired, ${padlockFee === 0 ? "free" : money(padlockFee, currency)}` : "Bring your own padlock"}</span></span>
      </button>
    </div>
  );
});
HostelLockerRow.displayName = "HostelLockerRow";

export { HostelLockerRow };
