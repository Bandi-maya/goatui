"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ReceiptState = "sending" | "sent" | "delivered" | "read";
export interface ReadReceiptRowProps extends Omit<LoaderBaseProps, "children"> {
  state: ReceiptState;
  /** Time text next to the status. */
  time?: string;
  /** Initials of people who read it, shown when state is read. */
  readers?: string[];
}

const TEXT: Record<ReceiptState, string> = { sending: "Sending", sent: "Sent", delivered: "Delivered", read: "Read" };

/** Delivery status line under a message: one check sent, two delivered, two in the accent color read. */
export const ReadReceiptRow = React.forwardRef<HTMLDivElement, ReadReceiptRowProps>(({ state, time, readers = [], className, label, ...props }, ref) => (
  <div ref={ref} aria-label={label} className={cn("box-border flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground", className)} {...props}>
    {state === "read" && readers.length > 0 && (
      <span className="flex -space-x-1" aria-hidden="true">
        {readers.slice(0, 3).map((r) => (<span key={r} className="grid h-4 w-4 place-items-center rounded-full border border-background bg-primary/20 text-[8px] font-semibold text-primary">{r}</span>))}
      </span>
    )}
    <span aria-hidden="true" className={cn("relative inline-flex h-3 w-4 items-center", state === "read" && "text-primary")}>
      {state !== "sending" && <CheckIcon className="absolute left-0 h-3 w-3" />}
      {(state === "delivered" || state === "read") && <CheckIcon className="absolute left-1.5 h-3 w-3" />}
      {state === "sending" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground motion-reduce:animate-none" />}
    </span>
    <span className={cn(state === "read" && "text-primary")}>{TEXT[state]}{time ? ` ${time}` : ""}</span>
    {state === "read" && readers.length > 0 && <span className="sr-only">by {readers.join(", ")}</span>}
  </div>
));
ReadReceiptRow.displayName = "ReadReceiptRow";
