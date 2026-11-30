"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type GeofenceState = "inside" | "outside" | "entering" | "exiting" | "unknown";

export interface GeofenceBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: GeofenceState;
  /** Zone name, such as "Downtown". */
  zone?: string;
}

const words: Record<GeofenceState, string> = { inside: "Inside", outside: "Outside", entering: "Entering", exiting: "Leaving", unknown: "Location unknown" };
const shape: Record<GeofenceState, string> = { inside: "bg-emerald-600", outside: "border border-muted-foreground bg-transparent", entering: "bg-primary", exiting: "bg-primary", unknown: "border border-dashed border-muted-foreground bg-transparent" };

/** Badge for whether something is in a zone. Each state has a word and its own dot shape or fill, so it never relies on color. Entering and leaving pulse (not with reduced motion). */
export function GeofenceBadge({ state, zone, className, ...props }: GeofenceBadgeProps) {
  const moving = state === "entering" || state === "exiting";
  return (
    <span role="status" className={cn("inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-medium text-card-foreground", className)} {...props}>
      <span aria-hidden className={cn("size-2 rounded-full", shape[state], moving && "animate-pulse motion-reduce:animate-none")} />
      {words[state]}{zone && state !== "unknown" ? ` ${zone}` : ""}
    </span>
  );
}
