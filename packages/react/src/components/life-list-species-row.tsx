"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LifeListSpeciesRowProps extends Base {
  name: string;
  /** Date first seen, text passed in. Empty when not yet seen. */
  firstSeen?: string;
  seen: boolean;
  onSeenChange: (seen: boolean) => void;
}

/** Life list row with a seen checkbox and the date first seen. */
export const LifeListSpeciesRow = React.forwardRef<HTMLLabelElement, LifeListSpeciesRowProps>(({ name, firstSeen, seen, onSeenChange, className, label, ...props }, ref) => (
  <label ref={ref} className={cn("box-border flex w-full max-w-lg cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...(props as React.LabelHTMLAttributes<HTMLLabelElement>)}>
    <input type="checkbox" checked={seen} onChange={(e) => onSeenChange(e.target.checked)} aria-label={`${name}, seen`} className="m-0 h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    <span className={cn("w-0 min-w-0 flex-1 truncate text-sm font-semibold", seen ? "text-foreground" : "text-muted-foreground")}>{label ?? name}</span>
    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{seen ? (firstSeen ?? "Seen") : "Not yet"}</span>
  </label>
));
LifeListSpeciesRow.displayName = "LifeListSpeciesRow";
