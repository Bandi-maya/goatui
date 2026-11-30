"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The boot dryers. */
export interface EdgewaxDryerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const EdgewaxDryerRow = React.forwardRef<HTMLDivElement, EdgewaxDryerRowProps>(
  function EdgewaxDryerRow(
    { className, note = "wet boots go straight onto the dryer posts at return; dry boots are the morning's first promise", ...props },
    ref
  ) {
    const [done, setDone] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Boot dryers</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            at return
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={done}
          onClick={() => setDone((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            done ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {done ? 'Loaded' : 'Mark them loaded'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? "Every post humming; tomorrow's first fittings start dry."
            : 'A rack of wet boots overnight means cold toes at nine.'}
        </p>
      </div>
    );
  }
);

export default EdgewaxDryerRow;
