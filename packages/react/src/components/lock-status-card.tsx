"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, pillButton, useControllable } from "../lib/iot-utils";

export interface LockStatusCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  locked?: boolean;
  defaultLocked?: boolean;
  onLockedChange?: (locked: boolean) => void;
  /** For example "Locked by Asha at 9:41". */
  lastChanged?: string;
  /** Battery percent. Under 20 is flagged. */
  battery?: number;
}

/** A door lock with its state, last change and a lock or unlock button. */
const LockStatusCard = React.forwardRef<HTMLDivElement, LockStatusCardProps>(({ name, locked, defaultLocked = true, onLockedChange, lastChanged, battery, className, ...props }, ref) => {
  const [isLocked, setLocked] = useControllable(locked, defaultLocked, onLockedChange);
  const low = battery !== undefined && battery < 20;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[300px]", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <strong className="block truncate text-sm">{name}</strong>
          <span role="status" className={cn("text-sm font-semibold", isLocked ? "text-success" : "text-warning")}>{isLocked ? "Locked" : "Unlocked"}</span>
        </div>
        {battery !== undefined ? <span className={cn("text-xs tabular-nums", low ? "font-semibold text-destructive" : "text-muted-foreground")}>{low ? "Low battery " : "Battery "}{battery}%</span> : null}
      </div>
      {lastChanged ? <p className="mt-1 text-xs text-muted-foreground">{lastChanged}</p> : null}
      <button type="button" onClick={() => setLocked(!isLocked)} className={cn(pillButton, "mt-3 w-full", isLocked ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground")}>
        {isLocked ? "Unlock" : "Lock"}
      </button>
    </div>
  );
});
LockStatusCard.displayName = "LockStatusCard";

export { LockStatusCard };
