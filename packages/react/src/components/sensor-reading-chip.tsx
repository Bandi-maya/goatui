"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ThermometerIcon, TrendingDownIcon, TrendingUpIcon, MinusIcon } from "../lib/icons";

export type SensorTrend = "up" | "down" | "flat";

export interface SensorReadingChipProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  label?: string;
  value?: string;
  unit?: string;
  trend?: SensorTrend;
  warning?: boolean;
  onSelect?: () => void;
}

const SensorReadingChip = React.forwardRef<HTMLButtonElement, SensorReadingChipProps>(
  ({ label = "Bedroom", value = "21.5", unit = "°C", trend = "up", warning = false, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={reduce ? undefined : { scale: 0.95 }}
        onClick={onSelect}
        aria-label={`${label} sensor, ${value} ${unit}`}
        className={cn(
          "flex items-center gap-2 rounded-full border bg-card py-1.5 pl-2 pr-3 shadow-sm transition-colors hover:border-primary/40",
          warning ? "border-warning/50" : "border-border",
          className
        )}
        {...props}
      >
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-full", warning ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary")}>
          <ThermometerIcon className="h-3.5 w-3.5" />
        </span>
        <span className="text-left">
          <span className="block text-[10px] text-muted-foreground">{label}</span>
          <span className="flex items-center gap-1 text-sm font-bold tabular-nums">
            {value}
            <span className="text-[10px] font-medium text-muted-foreground">{unit}</span>
          </span>
        </span>
        {trend === "up" && <TrendingUpIcon className={cn("h-3.5 w-3.5", warning ? "text-warning" : "text-success")} />}
        {trend === "down" && <TrendingDownIcon className="h-3.5 w-3.5 text-success" />}
        {trend === "flat" && <MinusIcon className="h-3.5 w-3.5 text-muted-foreground" />}
      </motion.button>
    );
  }
);
SensorReadingChip.displayName = "SensorReadingChip";

export { SensorReadingChip };
