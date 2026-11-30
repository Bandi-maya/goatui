"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { LightbulbIcon, PowerIcon } from "../lib/icons";

export interface DeviceTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  room?: string;
  on?: boolean;
  stateLabel?: string;
  onToggle?: (on: boolean) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DeviceTile = React.forwardRef<HTMLDivElement, DeviceTileProps>(
  ({ name = "Desk lamp", room = "Study", on = true, stateLabel, onToggle, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [isOn, setIsOn] = React.useState(on);
    const toggle = () => {
      const next = !isOn;
      setIsOn(next);
      onToggle?.(next);
    };

    return (
      <motion.div
        ref={ref}
        whileTap={reduce ? undefined : { scale: 0.98 }}
        className={cn(
          "flex w-full max-w-[170px] flex-col rounded-2xl border bg-card p-3 shadow-sm transition-colors",
          isOn ? "border-primary/40" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between">
          <motion.span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl",
              isOn ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
            )}
            animate={reduce ? undefined : { rotate: isOn ? 0 : -8, scale: isOn ? 1 : 0.92 }}
            transition={SPRING}
          >
            <LightbulbIcon className="h-4.5 w-4.5" />
          </motion.span>
          <button
            type="button"
            role="switch"
            aria-checked={isOn}
            aria-label={`${name} power`}
            onClick={toggle}
            className={cn(
              "relative h-6 w-10 rounded-full transition-colors",
              isOn ? "bg-primary" : "bg-muted"
            )}
          >
            <motion.span
              className="absolute top-0.5 h-5 w-5 rounded-full bg-card shadow"
              animate={{ left: isOn ? 18 : 2 }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </button>
        </div>
        <span className="mt-3 block truncate text-sm font-semibold">{name}</span>
        <span className="block truncate text-[11px] text-muted-foreground">{room}</span>
        <span className={cn("mt-1.5 flex items-center gap-1 text-[11px]", isOn ? "text-success" : "text-muted-foreground")}>
          <PowerIcon className="h-3 w-3" />
          {isOn ? stateLabel ?? "On" : "Off"}
        </span>
      </motion.div>
    );
  }
);
DeviceTile.displayName = "DeviceTile";

export { DeviceTile };
