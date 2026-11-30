"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InterlibraryLoanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  sourceLibrary?: string;
  status?: "requested" | "in-transit" | "ready";
  eta?: string;
}

const STATUS_META = {
  requested: { label: "Requested", tone: "bg-muted text-muted-foreground" },
  "in-transit": { label: "In transit", tone: "bg-primary/10 text-primary" },
  ready: { label: "Ready for pickup", tone: "bg-success/10 text-success" },
} as const;

/** Interlibrary loan row: title requested from another library network. */
export const InterlibraryLoanRow = React.forwardRef<HTMLDivElement, InterlibraryLoanRowProps>(function InterlibraryLoanRow(
  { className, title = "Vespers at Millbrook", sourceLibrary = "Northgate District Network", status = "in-transit", eta = "Dec 3", ...props }, ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-muted-foreground" aria-hidden="true">
        <path d="M17 8l4 4-4 4v-3H9v-2h8V8zM7 16l-4-4 4-4v3h8v2H7v3z" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        <p className="break-words text-xs text-muted-foreground">From {sourceLibrary} · arrives {eta}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
    </div>
  );
});
