"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

export interface RiskStop {
  word: string;
  description: string;
}

export interface RiskToleranceSliderCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  level?: number;
  stops?: RiskStop[];
  onChange?: (level: number) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_STOPS: RiskStop[] = [
  { word: "Very cautious", description: "Capital first. Mostly debt and gold, tiny equity slice." },
  { word: "Cautious", description: "Small swings are fine. Debt-heavy mix with some index funds." },
  { word: "Balanced", description: "Even split. Can hold through a 15% drawdown." },
  { word: "Growth", description: "Equity-heavy. Volatility is the price of returns." },
  { word: "Aggressive", description: "Maximum growth. Comfortable with 40% swings and leverage." },
];

const RiskToleranceSliderCard = React.forwardRef<HTMLDivElement, RiskToleranceSliderCardProps>(
  ({ level = 2, stops = DEFAULT_STOPS, onChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [value, setValue] = React.useState(level);
    const stop = stops[value];

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[340px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShieldIcon className="h-4 w-4" />
          </span>
          Risk tolerance
        </span>
        <motion.span
          key={value}
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="mt-2 block text-lg font-bold"
        >
          {stop.word}
        </motion.span>
        <div className="relative mt-2">
          <div className="flex justify-between px-0.5">
            {stops.map((_, i) => (
              <motion.span
                key={i}
                animate={{ scale: i === value ? 1.4 : 1, opacity: i <= value ? 1 : 0.35 }}
                transition={reduce ? { duration: 0 } : SPRING}
                className={cn("h-2 w-2 rounded-full", i <= value ? "bg-primary" : "bg-muted-foreground/50")}
              />
            ))}
          </div>
          <input
            type="range"
            min={0}
            max={stops.length - 1}
            step={1}
            value={value}
            aria-label="Risk tolerance"
            aria-valuetext={stop.word}
            onChange={(e) => {
              const next = Number(e.target.value);
              setValue(next);
              onChange?.(next);
            }}
            className="absolute inset-x-0 -top-1 h-4 w-full cursor-pointer opacity-0"
          />
        </div>
        <p className="mt-2 rounded-xl bg-muted px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
          {stop.description}
        </p>
      </div>
    );
  }
);
RiskToleranceSliderCard.displayName = "RiskToleranceSliderCard";

export { RiskToleranceSliderCard };
