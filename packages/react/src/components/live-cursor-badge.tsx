"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LiveCursor {
  id: string;
  name: string;
  color: "primary" | "success" | "warning" | "destructive";
  x: number;
  y: number;
  hint?: string;
}

export interface LiveCursorBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  cursors?: LiveCursor[];
  canvasLabel?: string;
}

const DEFAULT_CURSORS: LiveCursor[] = [
  { id: "c-1", name: "Asha", color: "primary", x: 18, y: 30, hint: "Editing" },
  { id: "c-2", name: "Dev", color: "success", x: 62, y: 58, hint: "Viewing" },
  { id: "c-3", name: "Lena", color: "warning", x: 38, y: 74 },
];

const CURSOR_TONE: Record<LiveCursor["color"], string> = {
  primary: "bg-primary text-primary-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive text-destructive-foreground",
};

const CURSOR_ARROW_TONE: Record<LiveCursor["color"], string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
};

const LiveCursorBadge = React.forwardRef<HTMLDivElement, LiveCursorBadgeProps>(
  ({ className, cursors = DEFAULT_CURSORS, canvasLabel = "Shared canvas preview", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">Live cursors</h3>
        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
          {cursors.length} here now
        </span>
      </div>
      <div
        role="img"
        aria-label={canvasLabel}
        className="relative mt-3 h-40 overflow-hidden rounded-md border border-dashed border-border bg-muted"
      >
        <span className="absolute inset-x-0 top-2 text-center text-[11px] text-muted-foreground">
          {canvasLabel}
        </span>
        {cursors.map((c) => (
          <span key={c.id} className="absolute flex items-start" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
            <svg
              viewBox="0 0 24 24"
              className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", CURSOR_ARROW_TONE[c.color])}
              fill="currentColor"
              aria-hidden
            >
              <path d="M5 3l14 7-6.5 1.5L9 18 5 3z" />
            </svg>
            <span
              className={cn(
                "ml-2 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium shadow-sm",
                CURSOR_TONE[c.color]
              )}
            >
              {c.name}
              {c.hint ? <span className="font-normal opacity-80">· {c.hint}</span> : null}
            </span>
          </span>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">
        Names follow each collaborator's pointer in real time.
      </p>
    </div>
  )
);
LiveCursorBadge.displayName = "LiveCursorBadge";

export { LiveCursorBadge };
