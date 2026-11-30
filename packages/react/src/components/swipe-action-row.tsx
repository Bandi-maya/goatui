"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SwipeAction {
  id: string;
  label: string;
  /** destructive styles the button red. */
  tone?: "default" | "destructive";
  onAction?: () => void;
}

export interface SwipeActionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  subtitle?: string;
  /** Actions revealed by swiping (rendered as buttons for the web). */
  actions?: SwipeAction[];
  onPress?: () => void;
}

/** Swipe action list row: a list row with trailing swipe actions (archive, delete). */
export const SwipeActionRow = React.forwardRef<HTMLDivElement, SwipeActionRowProps>(function SwipeActionRow(
  { className, title, subtitle, actions = [], onPress, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-stretch overflow-hidden rounded-lg border border-border bg-card", className)} {...props}>
      <button type="button" onClick={onPress} className={cn("min-w-0 flex-1 px-4 py-3 text-left", FOCUS_RING)}>
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
      </button>
      {actions.map((a) => (
        <button
          key={a.id}
          type="button"
          onClick={a.onAction}
          className={cn(
            "shrink-0 px-4 text-xs font-semibold transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none",
            a.tone === "destructive" ? "bg-destructive text-destructive-foreground" : "bg-muted text-foreground",
            FOCUS_RING
          )}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
});
