"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type EntertainerStatus = "pencilled" | "confirmed" | "cancelled";

export interface EntertainerBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  entertainer: string;
  /** What they do, for example Magic show. */
  act: string;
  /** Age range text. */
  ages: string;
  /** Time and length text. */
  when: string;
  /** Fee text. */
  fee: string;
  status: EntertainerStatus;
  /** What they need, for example A power socket. */
  needs?: readonly string[];
  /** Called by the action button: Confirm when pencilled, Rebook when cancelled. */
  onAction?: () => void;
}

const W: Record<EntertainerStatus, string> = { pencilled: "Pencilled in", confirmed: "Confirmed", cancelled: "Cancelled" };

/** An entertainer booking row. The act, entertainer, ages, time and fee, a status in words (Pencilled in dashed, Confirmed solid, Cancelled struck through), a list of what they need, and a Confirm or Rebook button when it applies. */
const EntertainerBookingRow = React.forwardRef<HTMLDivElement, EntertainerBookingRowProps>(({ entertainer, act, ages, when, fee, status, needs = [], onAction, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", status === "confirmed" ? "border-foreground" : status === "pencilled" ? "border-dashed border-foreground" : "border-border", className)} {...props}>
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className={cn("break-words text-sm font-semibold text-foreground", status === "cancelled" && "line-through")}>{act}</p>
        <p className="text-xs text-muted-foreground">{entertainer}, {ages}</p>
      </div>
      <p className="whitespace-nowrap text-sm font-semibold tabular-nums text-foreground">{fee}</p>
    </div>
    <p className="mt-1 text-xs tabular-nums text-foreground">{when}</p>
    <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", status === "confirmed" ? "border-foreground bg-foreground text-background" : status === "pencilled" ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground line-through")}>{status === "confirmed" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{W[status]}</p>
    {needs.length > 0 && <ul className="mt-2 flex flex-col gap-0.5 text-xs text-muted-foreground">{needs.map((n) => <li key={n} className="flex items-center gap-1.5"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-foreground" />{n}</li>)}</ul>}
    {status !== "confirmed" && <button type="button" onClick={onAction} className="mt-2 min-h-10 w-full rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{status === "pencilled" ? "Confirm booking" : "Rebook"}</button>}
  </div>
));
EntertainerBookingRow.displayName = "EntertainerBookingRow";

export { EntertainerBookingRow };
