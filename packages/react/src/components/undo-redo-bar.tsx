"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface UndoRedoBarProps extends React.HTMLAttributes<HTMLDivElement> {
  canUndo?: boolean;
  canRedo?: boolean;
  /** Labels of what undo/redo would do, e.g. "Undo crop". */
  undoLabel?: string;
  redoLabel?: string;
  onUndo?: () => void;
  onRedo?: () => void;
}

/** History undo redo bar: step back and forward through edits. */
export const UndoRedoBar = React.forwardRef<HTMLDivElement, UndoRedoBarProps>(function UndoRedoBar(
  { className, canUndo = false, canRedo = false, undoLabel = "Undo", redoLabel = "Redo", onUndo, onRedo, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-fit gap-1 rounded-full border border-border bg-card p-1", className)} {...props}>
      <button
        type="button"
        disabled={!canUndo}
        onClick={onUndo}
        className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 5h5a3.5 3.5 0 1 1 0 7H5" /><path d="M4.5 2.5 2 5l2.5 2.5" /></svg>
        {undoLabel}
      </button>
      <button
        type="button"
        disabled={!canRedo}
        onClick={onRedo}
        className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
      >
        {redoLabel}
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 5H5a3.5 3.5 0 1 0 0 7h2" /><path d="M7.5 2.5 10 5 7.5 7.5" /></svg>
      </button>
    </div>
  );
});
