"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairIntakeRowProps extends Base {
  /** Device, for example "Pixel 7". */
  device: string;
  /** Reported problem. */
  issue: string;
  /** Ticket number text. */
  ticket: string;
  /** Date received, as text. */
  receivedOn?: string;
  onOpen?: () => void;
}

/** Repair ticket intake row with device, issue and ticket number. */
export const RepairIntakeRow = React.forwardRef<HTMLDivElement, RepairIntakeRowProps>(({ device, issue, ticket, receivedOn, onOpen, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? device}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">{issue}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">Ticket {ticket}{receivedOn ? ` \u00b7 received ${receivedOn}` : ""}</p>
    </div>
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open ticket ${ticket}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
  </div>
));
RepairIntakeRow.displayName = "RepairIntakeRow";
