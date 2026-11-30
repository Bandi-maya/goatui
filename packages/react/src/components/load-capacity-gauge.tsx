"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ScaleIcon } from "../lib/icons";

export interface AxleLoad {
  id: string;
  label: string;
  pct: number;
}

export interface LoadCapacityGaugeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  vehicleLabel?: string;
  usedKg?: number;
  maxKg?: number;
  axles?: AxleLoad[];
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_AXLES: AxleLoad[] = [
  { id: "front", label: "Front axle", pct: 62 },
  { id: "rear", label: "Rear axle", pct: 88 },
];

const LoadCapacityGauge = React.forwardRef<HTMLDivElement, LoadCapacityGaugeProps>(
  ({ vehicleLabel = "Unit 12 - Tata Ace", usedKg = 612, maxKg = 750, axles = DEFAULT_AXLES, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const pct = Math.min(100, Math.round((usedKg / maxKg) * 100));
    const over = pct >= 95;
    const warn = pct >= 80 && !over;

    const R = 54;
    const CX = 70;
    const CY = 62;
    const arc = Math.PI * R;
    const filled = (pct / 100) * arc;

    return (
      <div ref={ref} className={cn("w-full max-w-xs rounded-2xl border bg-card p-4 text-center shadow-sm", over ? "border-destructive/50" : "border-border", className)} {...props}>
        <p className="flex items-center justify-center gap-1.5 text-sm font-semibold tracking-tight">
          <ScaleIcon className="h-4 w-4 text-muted-foreground" /> {vehicleLabel}
        </p>
        <div className="relative mx-auto mt-2 h-[76px] w-[140px]">
          <svg viewBox="0 0 140 76" className="h-full w-full" role="img" aria-label={`Load ${usedKg} of ${maxKg} kg`}>
            <path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-muted" />
            <motion.path
              d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              className={over ? "stroke-destructive" : warn ? "stroke-warning" : "stroke-success"}
              strokeDasharray={`${filled} ${arc}`}
              initial={reduce ? false : { strokeDasharray: `0 ${arc}` }}
              animate={{ strokeDasharray: `${filled} ${arc}` }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </svg>
          <div className="absolute inset-x-0 bottom-0">
            <p className={cn("text-xl font-bold tabular-nums leading-none", over ? "text-destructive" : "text-foreground")}>{pct}%</p>
            <p className="text-[10px] tabular-nums text-muted-foreground">{usedKg} / {maxKg} kg</p>
          </div>
        </div>
        {over ? <p className="mt-1 text-xs font-medium text-destructive">Over safe load - remove cargo before dispatch.</p> : null}
        <div className="mt-3 grid gap-1.5">
          {axles.map((a) => (
            <div key={a.id} className="flex items-center gap-2">
              <span className="w-16 shrink-0 text-left text-[11px] text-muted-foreground">{a.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <motion.span
                  className={cn("block h-full rounded-full", a.pct >= 85 ? "bg-warning" : "bg-primary")}
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: `${a.pct}%` }}
                  transition={reduce ? { duration: 0 } : SPRING}
                />
              </span>
              <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">{a.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
LoadCapacityGauge.displayName = "LoadCapacityGauge";

export { LoadCapacityGauge };
