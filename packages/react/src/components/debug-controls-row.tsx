"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type DebugAction = "continue" | "step-over" | "step-into" | "step-out";

export interface DebugControlsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  file?: string;
  line?: number;
  state?: "paused" | "running";
  onAction?: (action: DebugAction) => void;
}

const ACTIONS: { id: DebugAction; label: string }[] = [
  { id: "continue", label: "Continue" },
  { id: "step-over", label: "Step over" },
  { id: "step-into", label: "Step into" },
  { id: "step-out", label: "Step out" },
];

/** Debug controls row: continue and step actions with the paused position. */
export const DebugControlsRow = React.forwardRef<HTMLDivElement, DebugControlsRowProps>(function DebugControlsRow(
  { className, file = "badges.ts", line = 24, state = "paused", onAction, ...props }, ref
) {
  const running = state === "running";
  return (
    <div ref={ref} className={cn("flex w-full flex-wrap items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2", className)} {...props}>
      <span
        className={cn("mr-1 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium", running ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}
      >
        <span className={cn("size-1.5 rounded-full", running ? "bg-success" : "bg-warning")} aria-hidden="true" />
        {running ? "Running" : "Paused"}
      </span>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Debugger controls">
        {ACTIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            disabled={running}
            onClick={() => onAction?.(a.id)}
            className={cn(
              "rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40",
              FOCUS_RING
            )}
          >
            {a.label}
          </button>
        ))}
      </div>
      <p className="ml-auto break-words font-mono text-xs tabular-nums text-muted-foreground">
        {file}:<span className="text-foreground">{line}</span>
      </p>
    </div>
  );
});
