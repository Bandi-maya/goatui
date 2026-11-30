"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckCheckIcon, CheckIcon, SpinnerIcon } from "../lib/icons";
import { Button } from "./button";

export interface ReadAllBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  unreadCount?: number;
  filterLabel?: string;
  onFilterClick?: () => void;
  onMarkAllRead?: () => void | Promise<void>;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const ReadAllBar = React.forwardRef<HTMLDivElement, ReadAllBarProps>(
  ({ unreadCount = 7, filterLabel = "All types", onFilterClick, onMarkAllRead, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [state, setState] = React.useState<"idle" | "busy" | "done">("idle");

    const run = async () => {
      if (state !== "idle") return;
      setState("busy");
      await onMarkAllRead?.();
      setState("done");
    };

    const count = state === "done" ? 0 : unreadCount;

    return (
      <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-sm", className)} {...props}>
        <motion.span
          key={count}
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums", count > 0 ? "bg-primary/10 text-primary" : "bg-success/15 text-success")}
        >
          {count > 0 ? `${count} unread` : "All read"}
        </motion.span>
        <button type="button" onClick={onFilterClick} className="text-xs font-medium text-muted-foreground hover:text-foreground">
          {filterLabel}
        </button>
        <Button
          size="sm"
          variant={state === "done" ? "outline" : "default"}
          className="ml-auto"
          disabled={state !== "idle" || unreadCount === 0}
          onClick={run}
        >
          {state === "busy" ? (
            <><SpinnerIcon className="mr-1 h-3.5 w-3.5 animate-spin" /> Marking</>
          ) : state === "done" ? (
            <><CheckIcon className="mr-1 h-3.5 w-3.5" /> Done</>
          ) : (
            <><CheckCheckIcon className="mr-1 h-3.5 w-3.5" /> Mark all read</>
          )}
        </Button>
      </div>
    );
  }
);
ReadAllBar.displayName = "ReadAllBar";

export { ReadAllBar };
