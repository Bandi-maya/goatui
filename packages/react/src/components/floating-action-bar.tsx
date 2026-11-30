"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface FloatingBarAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  onSelect?: () => void;
}

export interface FloatingActionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Shows or hides the bar. */
  visible: boolean;
  /** Summary on the left, for example "3 selected". */
  summary?: React.ReactNode;
  actions: FloatingBarAction[];
  onDismiss?: () => void;
  dismissLabel?: string;
  position?: "fixed" | "absolute";
}

/** Pill-shaped toolbar that floats above the bottom edge, for bulk actions on a selection. */
const FloatingActionBar = React.forwardRef<HTMLDivElement, FloatingActionBarProps>(
  ({ visible, summary, actions, onDismiss, dismissLabel = "Clear selection", position = "fixed", className, ...props }, ref) => {
    if (!visible) return null;
    return (
      <div ref={ref} role="toolbar" aria-label="Selection actions" className={cn(position, "inset-x-3 bottom-4 z-40 mx-auto flex max-w-md items-center gap-1 rounded-full border border-border bg-card px-2 py-1.5 text-card-foreground shadow-lg", className)} {...props}>
        {summary ? <span className="px-3 text-sm font-medium" role="status">{summary}</span> : null}
        <div className="ml-auto flex items-center gap-1">
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={a.onSelect} className={cn("flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", a.destructive && "text-destructive")}>
              {a.icon ? <span aria-hidden>{a.icon}</span> : null}
              {a.label}
            </button>
          ))}
          {onDismiss ? (
            <button type="button" aria-label={dismissLabel} onClick={onDismiss} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span aria-hidden>×</span>
            </button>
          ) : null}
        </div>
      </div>
    );
  }
);
FloatingActionBar.displayName = "FloatingActionBar";
export { FloatingActionBar };
