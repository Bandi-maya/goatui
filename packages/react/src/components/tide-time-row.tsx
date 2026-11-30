"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TideTimeRowProps extends Base {
  kind: "high" | "low";
  /** Time text passed in. */
  time: string;
  /** Height text passed in, for example "1.8 m". */
  height: string;
  /** Marks the next tide. */
  next?: boolean;
}

/** Tide row with High or Low in words, the time and the height. */
export const TideTimeRow = React.forwardRef<HTMLDivElement, TideTimeRowProps>(({ kind, time, height, next, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-sm items-center gap-3 rounded-xl border bg-card px-3 py-2.5", next ? "border-primary" : "border-border", className)} {...props}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="shrink-0 fill-none stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{kind === "high" ? <path d="M12 19V5M6 11l6-6 6 6" /> : <path d="M12 5v14M6 13l6 6 6-6" />}</svg>
    <span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? (kind === "high" ? "High tide" : "Low tide")}{next && <span className="ml-1.5 text-xs font-medium text-muted-foreground">Next</span>}</span>
    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{time}</span>
    <span className="w-14 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{height}</span>
  </div>
));
TideTimeRow.displayName = "TideTimeRow";
