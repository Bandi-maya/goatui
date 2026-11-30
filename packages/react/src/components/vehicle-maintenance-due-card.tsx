"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CalendarIcon, WrenchIcon } from "../lib/icons";
import { Button } from "./button";

export interface VehicleMaintenanceDueCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  vehicleLabel?: string;
  plateLabel?: string;
  serviceLabel?: string;
  currentOdometer?: number;
  dueOdometer?: number;
  intervalKm?: number;
  dueDateLabel?: string;
  onSchedule?: () => void;
  onSnooze?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const VehicleMaintenanceDueCard = React.forwardRef<HTMLDivElement, VehicleMaintenanceDueCardProps>(
  ({
    vehicleLabel = "Tata Ace - Unit 12",
    plateLabel = "TS 09 UB 4421",
    serviceLabel = "Oil and filter change",
    currentOdometer = 48750,
    dueOdometer = 50000,
    intervalKm = 10000,
    dueDateLabel = "or by Dec 15",
    onSchedule,
    onSnooze,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const kmLeft = Math.max(0, dueOdometer - currentOdometer);
    const pct = Math.min(100, Math.round(((intervalKm - kmLeft) / intervalKm) * 100));
    const tone = kmLeft <= 500 ? "text-destructive" : kmLeft <= 2000 ? "text-warning" : "text-success";

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning/15 text-warning">
            <WrenchIcon className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-tight">{serviceLabel}</p>
            <p className="text-xs text-muted-foreground">{vehicleLabel} - {plateLabel}</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-muted-foreground tabular-nums">{currentOdometer.toLocaleString()} km</span>
            <span className={cn("font-semibold tabular-nums", tone)}>{kmLeft.toLocaleString()} km left</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Service interval used">
            <motion.div
              className={cn("h-full rounded-full", kmLeft <= 500 ? "bg-destructive" : kmLeft <= 2000 ? "bg-warning" : "bg-success")}
              initial={reduce ? false : { width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </div>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
            <CalendarIcon className="h-3 w-3" /> Due at {dueOdometer.toLocaleString()} km {dueDateLabel}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={onSnooze}>Remind later</Button>
          <Button size="sm" onClick={onSchedule}>Schedule service</Button>
        </div>
      </div>
    );
  }
);
VehicleMaintenanceDueCard.displayName = "VehicleMaintenanceDueCard";

export { VehicleMaintenanceDueCard };
