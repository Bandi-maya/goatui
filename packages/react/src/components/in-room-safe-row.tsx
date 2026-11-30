"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

/** The in-room safe: is it locked, and lock it again before you head out. */
export interface InRoomSafeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  defaultLocked?: boolean;
  onToggle?: (locked: boolean) => void;
}

export const InRoomSafeRow = React.forwardRef<HTMLDivElement, InRoomSafeRowProps>(
  function InRoomSafeRow({ className, defaultLocked = false, onToggle, ...props }, ref) {
    const [locked, setLocked] = React.useState(defaultLocked);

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
          <p className="text-sm font-medium text-foreground">In-room safe</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              locked ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {locked ? "Locked" : "Open"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Fits a 15-inch laptop. Uses your own 4-digit PIN.
        </p>
        <button
          type="button"
          aria-pressed={locked}
          onClick={() => {
            setLocked(!locked);
            onToggle?.(!locked);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            locked
              ? "border border-border bg-transparent text-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          <ShieldIcon className="h-3 w-3" /> {locked ? "Unlock with PIN" : "Lock with my PIN"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {locked ? "Locked with your PIN." : "Open. Lock it before you head out."}
        </p>
      </div>
    );
  }
);

export default InRoomSafeRow;
