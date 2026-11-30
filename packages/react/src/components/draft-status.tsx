"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface DraftStatusProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: "idle" | "saving" | "saved" | "error";
  /** Text after Saved, for example "2 minutes ago". */
  savedText?: string;
  onRetry?: () => void;
}

/** Small autosave indicator: Unsaved changes, Saving, Saved, or an error with Retry. A polite live region announces changes. */
const DraftStatus = React.forwardRef<HTMLSpanElement, DraftStatusProps>(
  ({ state, savedText, onRetry, className, ...props }, ref) => {
    const text = state === "saving" ? "Saving draft" : state === "saved" ? `Draft saved${savedText ? ` ${savedText}` : ""}` : state === "error" ? "Could not save" : "Unsaved changes";
    return (
      <span ref={ref} role="status" aria-live="polite" data-state={state} className={cn("inline-flex items-center gap-2 text-xs text-muted-foreground", className)} {...props}>
        <span aria-hidden className={cn("size-2 rounded-full", state === "saving" && "animate-pulse bg-warning motion-reduce:animate-none", state === "saved" && "bg-success", state === "error" && "bg-destructive", state === "idle" && "bg-muted-foreground/50")} />
        {text}
        {state === "error" && onRetry ? <button type="button" onClick={onRetry} className="rounded px-1 text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button> : null}
      </span>
    );
  }
);
DraftStatus.displayName = "DraftStatus";
export { DraftStatus };
