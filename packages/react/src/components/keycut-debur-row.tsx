"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Deburring the fresh key. */
export interface KeycutDeburRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const KeycutDeburRow = React.forwardRef<HTMLDivElement, KeycutDeburRowProps>(
  function KeycutDeburRow(
    { className, note = "the burr comes off on the wire wheel; a key should leave smooth as a coin", ...props },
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
          <p className="text-sm font-medium text-foreground">Deburring</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            wire wheel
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
          {done ? "Burrs off" : "Mark it deburred"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? "Edges smooth top and bottom; it will not shave the lock."
            : "A burr left on shaves the plug every turn; two seconds on the wheel prevents it."}
        </p>
      </div>
    );
  }
);

export default KeycutDeburRow;
