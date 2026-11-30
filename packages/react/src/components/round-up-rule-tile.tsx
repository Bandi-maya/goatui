"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { SparklesIcon } from "../lib/icons";

export interface RoundUpRuleTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  roundToLabel?: string;
  exampleFrom?: string;
  exampleTo?: string;
  exampleSaved?: string;
  monthTotalLabel?: string;
  enabled?: boolean;
  onToggle?: (enabled: boolean) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const RoundUpRuleTile = React.forwardRef<HTMLDivElement, RoundUpRuleTileProps>(
  ({ roundToLabel = "Round to nearest ₹10", exampleFrom = "₹46", exampleTo = "₹50", exampleSaved = "₹4", monthTotalLabel = "₹312 saved this month", enabled = true, onToggle, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [isOn, setIsOn] = React.useState(enabled);

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[240px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-start justify-between">
          <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", isOn ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
            <SparklesIcon className="h-4.5 w-4.5" />
          </span>
          <Switch
            checked={isOn}
            onCheckedChange={(next) => {
              setIsOn(next);
              onToggle?.(next);
            }}
            aria-label="Round up rule"
          />
        </div>
        <span className="mt-2 block text-sm font-semibold">Round up</span>
        <span className="block text-[11px] text-muted-foreground">{roundToLabel}</span>
        <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-muted px-2.5 py-2 text-xs tabular-nums">
          <span className="text-muted-foreground line-through decoration-destructive/60">{exampleFrom}</span>
          <motion.span
            key={isOn ? "on" : "off"}
            initial={reduce ? false : { scale: 0.85, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={SPRING}
            className="font-bold"
          >
            {exampleTo}
          </motion.span>
          <span className={cn("ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-semibold", isOn ? "bg-success/15 text-success" : "bg-muted-foreground/10 text-muted-foreground")}>
            save {exampleSaved}
          </span>
        </div>
        <span className="mt-2 block text-[11px] text-muted-foreground">{isOn ? monthTotalLabel : "Round ups paused"}</span>
      </div>
    );
  }
);
RoundUpRuleTile.displayName = "RoundUpRuleTile";

export { RoundUpRuleTile };
