"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { LockIcon } from "../lib/icons";

export interface DoorLockStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  locked?: boolean;
  lastEventLabel?: string;
  onToggle?: (locked: boolean) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DoorLockStatusRow = React.forwardRef<HTMLDivElement, DoorLockStatusRowProps>(
  ({ name = "Front door", locked = true, lastEventLabel = "2 min ago", onToggle, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [isLocked, setIsLocked] = React.useState(locked);
    const toggle = () => {
      const next = !isLocked;
      setIsLocked(next);
      onToggle?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[340px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <motion.span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            isLocked ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
          )}
          animate={reduce ? undefined : { scale: isLocked ? 1 : [1, 1.08, 1] }}
          transition={SPRING}
        >
          <LockIcon className="h-4.5 w-4.5" />
        </motion.span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{name}</span>
          <span className={cn("text-[11px]", isLocked ? "text-success" : "text-warning")}>
            {isLocked ? "Locked" : "Unlocked"} - {lastEventLabel}
          </span>
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-label={isLocked ? `Unlock ${name}` : `Lock ${name}`}
          className={cn(
            "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
            isLocked
              ? "border border-border bg-card hover:border-warning/50 hover:text-warning"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {isLocked ? "Unlock" : "Lock"}
        </button>
      </div>
    );
  }
);
DoorLockStatusRow.displayName = "DoorLockStatusRow";

export { DoorLockStatusRow };
