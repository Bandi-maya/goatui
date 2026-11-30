"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronDownIcon, ChevronUpIcon, FlameIcon } from "../lib/icons";

export interface ThermostatDialProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  currentC?: number;
  targetC?: number;
  minC?: number;
  maxC?: number;
  mode?: "heat" | "eco" | "off";
  onTargetChange?: (targetC: number) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const R = 84;
const CIRC = 2 * Math.PI * R;

const ThermostatDial = React.forwardRef<HTMLDivElement, ThermostatDialProps>(
  ({ currentC = 21.2, targetC = 22, minC = 16, maxC = 28, mode = "heat", onTargetChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [target, setTarget] = React.useState(targetC);
    const frac = Math.min(1, Math.max(0, (target - minC) / (maxC - minC)));
    const step = (delta: number) => {
      const next = Math.min(maxC, Math.max(minC, target + delta));
      setTarget(next);
      onTargetChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[240px] flex-col items-center rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="relative">
          <svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label={`Target ${target} degrees`}>
            <circle cx="100" cy="100" r={R} fill="none" strokeWidth="10" className="stroke-muted" strokeLinecap="round" />
            <motion.circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              className={mode === "off" ? "stroke-muted-foreground/40" : "stroke-primary"}
              strokeDasharray={CIRC}
              initial={reduce ? false : { strokeDashoffset: CIRC }}
              animate={{ strokeDashoffset: CIRC * (1 - frac * 0.75) }}
              transition={reduce ? { duration: 0 } : SPRING}
              transform="rotate(135 100 100)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[11px] text-muted-foreground">{currentC.toFixed(1)}° now</span>
            <motion.span
              key={target}
              initial={reduce ? false : { scale: 0.9, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING}
              className="text-4xl font-bold tabular-nums"
            >
              {target}°
            </motion.span>
            <span className={cn(
              "mt-1 flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
              mode === "heat" ? "bg-warning/15 text-warning" : mode === "eco" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}>
              <FlameIcon className="h-3 w-3" />
              {mode === "heat" ? "Heating" : mode === "eco" ? "Eco" : "Off"}
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease target temperature"
            disabled={target <= minC}
            onClick={() => step(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-40"
          >
            <ChevronDownIcon className="h-4 w-4" />
          </button>
          <span className="text-[11px] text-muted-foreground">Target temperature</span>
          <button
            type="button"
            aria-label="Increase target temperature"
            disabled={target >= maxC}
            onClick={() => step(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-40"
          >
            <ChevronUpIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }
);
ThermostatDial.displayName = "ThermostatDial";

export { ThermostatDial };
