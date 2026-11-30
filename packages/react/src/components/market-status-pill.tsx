"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MarketStatusPillProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  "aria-label"?: string;
  status: "open" | "closed";
  /** e.g. "closes 3:30 PM" or "opens 9:15 AM". */
  note?: string;
  market?: string;
}

/** Market status pill: a breathing dot while open, quiet when closed. */
const MarketStatusPill = React.forwardRef<HTMLSpanElement, MarketStatusPillProps>(
  ({ className, "aria-label": ariaLabel, status, note, market, ...props }, ref) => {
    const open = status === "open";
    return (
      <span
        ref={ref}
        role="status"
        aria-label={ariaLabel ?? `${market ? `${market} market` : "Market"} ${open ? "open" : "closed"}${note ? `, ${note}` : ""}`}
        className={cn(
          "inline-flex min-h-8 items-center gap-2 rounded-full border px-3 text-xs font-medium",
          open ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground",
          className
        )}
        {...props}
      >
        <span className="relative flex size-2" aria-hidden>
          {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />}
          <span className={cn("relative inline-flex size-2 rounded-full", open ? "bg-success" : "bg-muted-foreground/50")} />
        </span>
        {market && <span className="font-semibold">{market}</span>}
        {open ? "Open" : "Closed"}
        {note && <span className="text-muted-foreground/80">· {note}</span>}
      </span>
    );
  }
);
MarketStatusPill.displayName = "MarketStatusPill";

export { MarketStatusPill };
