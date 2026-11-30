"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export type ReleaseCheckState = "done" | "in-progress" | "blocked" | "todo";

export interface ReleaseChecklistRowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  owner?: string;
  version?: string;
  state?: ReleaseCheckState;
  onStateChange?: (state: ReleaseCheckState) => void;
}

const STATE_LABEL: Record<ReleaseCheckState, string> = {
  done: "Done",
  "in-progress": "In progress",
  blocked: "Blocked",
  todo: "To do",
};

const STATE_CLS: Record<ReleaseCheckState, string> = {
  done: "text-success",
  "in-progress": "text-primary",
  blocked: "text-destructive",
  todo: "text-muted-foreground",
};

/** Release checklist row: toggleable release task with owner, version and state. */
export const ReleaseChecklistRow = React.forwardRef<HTMLDivElement, ReleaseChecklistRowProps>(function ReleaseChecklistRow(
  { className, title = "Update changelog and release notes", owner = "Priya", version = "v2.4.0", state = "todo", onStateChange, ...props }, ref
) {
  const done = state === "done";
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2", className)} {...props}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={`Mark "${title}" done`}
        onClick={() => onStateChange?.(done ? "todo" : "done")}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out motion-reduce:transition-none",
          done ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background",
          FOCUS_RING
        )}
      >
        {done && <TickIcon size={11} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", done ? "text-muted-foreground line-through" : "text-foreground")}>{title}</p>
        <p className="text-xs text-muted-foreground">{owner} · {version}</p>
      </div>
      <span className={cn("shrink-0 text-xs font-medium", STATE_CLS[state])}>{STATE_LABEL[state]}</span>
    </div>
  );
});
