"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, ClockIcon, TruckIcon } from "../lib/icons";
import { Button } from "./button";

export type DockSlotStatus = "open" | "booked" | "checked-in";

export interface DockAppointmentSlotProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  dockLabel?: string;
  windowLabel?: string;
  carrierLabel?: string;
  status?: DockSlotStatus;
  onBook?: () => void;
  onCheckIn?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DockAppointmentSlot = React.forwardRef<HTMLDivElement, DockAppointmentSlotProps>(
  ({ dockLabel = "Dock 3", windowLabel = "14:00 - 14:45", carrierLabel, status = "open", onBook, onCheckIn, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [state, setState] = React.useState<DockSlotStatus>(status);

    const pill = {
      open: "bg-success/15 text-success",
      booked: "bg-warning/15 text-warning",
      "checked-in": "bg-primary/10 text-primary",
    }[state];

    return (
      <motion.div
        ref={ref}
        layout={!reduce}
        transition={reduce ? { duration: 0 } : SPRING}
        className={cn("flex w-full max-w-md items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm", className)}
        {...props}
      >
        <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-muted">
          <TruckIcon className="h-4 w-4 text-muted-foreground" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold tracking-tight">{dockLabel}</p>
          <p className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
            <ClockIcon className="h-3 w-3" /> {windowLabel}
            {carrierLabel ? <span className="truncate"> - {carrierLabel}</span> : null}
          </p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", pill)}>
          {state === "checked-in" ? "Checked in" : state}
        </span>
        {state === "open" ? (
          <Button size="sm" onClick={() => { setState("booked"); onBook?.(); }}>Book</Button>
        ) : state === "booked" ? (
          <Button size="sm" variant="outline" onClick={() => { setState("checked-in"); onCheckIn?.(); }}>
            <CheckIcon className="mr-1 h-3.5 w-3.5" /> Check in
          </Button>
        ) : null}
      </motion.div>
    );
  }
);
DockAppointmentSlot.displayName = "DockAppointmentSlot";

export { DockAppointmentSlot };
