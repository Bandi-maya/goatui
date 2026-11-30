"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TruckIcon } from "../lib/icons";

export interface DispatchJob {
  id: string;
  code: string;
  destination: string;
  windowLabel: string;
  urgent?: boolean;
}

export interface DispatchBoardLaneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  title?: string;
  jobs?: DispatchJob[];
  capacity?: number;
  onOpenJob?: (id: string) => void;
  onAssign?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_JOBS: DispatchJob[] = [
  { id: "j1", code: "LD-4821", destination: "Hyderabad Central", windowLabel: "10:00-12:00", urgent: true },
  { id: "j2", code: "LD-4822", destination: "Kukatpally DC", windowLabel: "11:30-13:00" },
  { id: "j3", code: "LD-4825", destination: "Airport Cargo", windowLabel: "14:00-15:30" },
];

const DispatchBoardLane = React.forwardRef<HTMLDivElement, DispatchBoardLaneProps>(
  ({ title = "Ready to dispatch", jobs = DEFAULT_JOBS, capacity = 6, onOpenJob, onAssign, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const over = jobs.length > capacity;

    return (
      <div ref={ref} className={cn("flex w-full max-w-xs flex-col rounded-2xl border bg-muted/30 shadow-sm", over ? "border-warning/50" : "border-border", className)} {...props}>
        <div className="flex items-center gap-2 px-3 py-2.5">
          <p className="text-sm font-semibold tracking-tight">{title}</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums", over ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground")}>
            {jobs.length}/{capacity}
          </span>
          <button type="button" onClick={onAssign} className="ml-auto text-xs font-medium text-primary hover:underline">
            Assign
          </button>
        </div>
        <ul className="grid flex-1 content-start gap-2 p-2">
          <AnimatePresence initial={false}>
            {jobs.map((j) => (
              <motion.li
                key={j.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={reduce ? { duration: 0 } : SPRING}
              >
                <button
                  type="button"
                  onClick={() => onOpenJob?.(j.id)}
                  className={cn("w-full rounded-xl border bg-card p-3 text-left shadow-sm transition-colors hover:border-primary/40", j.urgent ? "border-destructive/40" : "border-border")}
                >
                  <span className="flex items-center gap-2">
                    <TruckIcon className={cn("h-3.5 w-3.5 shrink-0", j.urgent ? "text-destructive" : "text-muted-foreground")} />
                    <span className="text-sm font-semibold tabular-nums">{j.code}</span>
                    {j.urgent ? <span className="rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive">Urgent</span> : null}
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">{j.destination}</span>
                  <span className="mt-0.5 block text-[11px] tabular-nums text-muted-foreground">{j.windowLabel}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {over ? <p className="border-t border-warning/40 bg-warning/[0.06] px-3 py-1.5 text-[11px] font-medium text-warning">Over lane capacity - rebalance loads.</p> : null}
      </div>
    );
  }
);
DispatchBoardLane.displayName = "DispatchBoardLane";

export { DispatchBoardLane };
