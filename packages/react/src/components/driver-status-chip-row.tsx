"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DriverStatus {
  id: string;
  name: string;
  initials: string;
  status: "driving" | "resting" | "off-duty";
  hoursLeftLabel?: string;
}

export interface DriverStatusChipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  drivers?: DriverStatus[];
  activeId?: string;
  onSelect?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const STATUS_STYLE: Record<DriverStatus["status"], { dot: string; label: string }> = {
  driving: { dot: "bg-success", label: "Driving" },
  resting: { dot: "bg-warning", label: "Resting" },
  "off-duty": { dot: "bg-muted-foreground/50", label: "Off duty" },
};

const DEFAULT_DRIVERS: DriverStatus[] = [
  { id: "d1", name: "Arjun", initials: "AK", status: "driving", hoursLeftLabel: "4h 10m left" },
  { id: "d2", name: "Sana", initials: "SR", status: "resting", hoursLeftLabel: "Back 3:15 PM" },
  { id: "d3", name: "Vikram", initials: "VP", status: "off-duty" },
  { id: "d4", name: "Leela", initials: "LN", status: "driving", hoursLeftLabel: "6h 45m left" },
];

const DriverStatusChipRow = React.forwardRef<HTMLDivElement, DriverStatusChipRowProps>(
  ({ drivers = DEFAULT_DRIVERS, activeId, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("flex w-full max-w-lg gap-2 overflow-x-auto rounded-2xl border border-border bg-card p-2 shadow-sm", className)} {...props}>
        {drivers.map((d) => {
          const style = STATUS_STYLE[d.status];
          const isActive = d.id === activeId;
          return (
            <motion.button
              key={d.id}
              type="button"
              whileTap={reduce ? undefined : { scale: 0.97 }}
              onClick={() => onSelect?.(d.id)}
              aria-pressed={isActive}
              className={cn("flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition-colors", isActive ? "border-primary bg-primary/[0.06]" : "border-border hover:bg-muted/40")}
            >
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-muted text-[10px] font-bold">
                {d.initials}
                <span className={cn("absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card", style.dot)} aria-hidden />
              </span>
              <span>
                <span className="block text-xs font-medium">{d.name}</span>
                <span className="block text-[10px] text-muted-foreground">{d.hoursLeftLabel ?? style.label}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
    );
  }
);
DriverStatusChipRow.displayName = "DriverStatusChipRow";

export { DriverStatusChipRow };
