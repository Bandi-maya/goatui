"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FittingAppointmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** What is being fitted, for example Dress. */
  item: string;
  /** Which fitting this is. */
  fitting: number;
  /** How many fittings in all. */
  of: number;
  /** Day and time text. */
  when: string;
  /** Shop name. */
  shop: string;
  confirmed?: boolean;
  defaultConfirmed?: boolean;
  onConfirmedChange?: (confirmed: boolean) => void;
}

/** A dress fitting appointment row. The item and which fitting it is (Fitting 2 of 3), a segment mark per fitting, the day, time and shop, and a toggle button that reads Confirm or Confirmed. */
const FittingAppointmentRow = React.forwardRef<HTMLDivElement, FittingAppointmentRowProps>(({ item, fitting, of, when, shop, confirmed, defaultConfirmed = false, onConfirmedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultConfirmed);
  const on = confirmed ?? inner;
  const flip = () => { if (confirmed === undefined) setInner(!on); onConfirmedChange?.(!on); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="min-w-[9rem] flex-1">
        <p className="text-sm font-semibold text-foreground">{item}, fitting {fitting} of {of}</p>
        <span aria-hidden className="mt-1 flex gap-1">{Array.from({ length: of }, (_, i) => <span key={i} className={cn("h-1.5 w-6 rounded-sm border", i < fitting ? "border-foreground bg-foreground" : "border-dashed border-border")} />)}</span>
        <p className="mt-1 text-xs tabular-nums text-foreground">{when}</p>
        <p className="text-xs text-muted-foreground">{shop}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={flip} className={cn("flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border-2 border-foreground px-3 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "bg-foreground text-background" : "text-foreground hover:bg-muted")}>
        {on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Confirmed" : "Confirm"}
      </button>
    </div>
  );
});
FittingAppointmentRow.displayName = "FittingAppointmentRow";

export { FittingAppointmentRow };
