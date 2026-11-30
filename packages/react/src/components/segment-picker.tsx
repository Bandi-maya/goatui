"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, SunIcon, MoonIcon, MonitorIcon } from "../lib/select-shared";

export interface SegmentPickerOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SegmentPickerOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
}

const DEMO_OPTIONS: SegmentPickerOption[] = [
  { value: "light", label: "Light", icon: <SunIcon /> },
  { value: "dark", label: "Dark", icon: <MoonIcon /> },
  { value: "system", label: "System", icon: <MonitorIcon /> },
];

/** Radio-style segmented control with a sliding pill. Migration of gallery SelectFamily SegmentPicker. */
const SegmentPicker = React.forwardRef<HTMLDivElement, SegmentPickerProps>(
  ({ options = DEMO_OPTIONS, value, defaultValue = "system", onValueChange, label = "Appearance", className, ...props }, ref) => {
    const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
    const reduce = useReducedMotion();
    const idx = Math.max(0, options.findIndex((t) => t.value === current));
    const labelId = React.useId();
    return (
      <div ref={ref} className={cn("flex w-full max-w-[340px] flex-col gap-1.5", className)} {...props}>
        <span id={labelId} className="text-xs font-semibold text-muted-foreground">
          {label}
        </span>
        <div role="radiogroup" aria-labelledby={labelId} className="relative grid grid-cols-3 rounded-xl bg-muted p-[3px]">
          <motion.span
            aria-hidden
            className="absolute bottom-[3px] left-[3px] top-[3px] rounded-[9px] bg-card shadow-sm"
            style={{ width: `calc((100% - 6px) / ${options.length})` }}
            initial={false}
            animate={{ x: `${idx * 100}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 34 }}
          />
          {options.map((t) => (
            <button
              key={t.value}
              type="button"
              role="radio"
              aria-checked={t.value === current}
              onClick={() => setCurrent(t.value)}
              className={cn(
                "relative flex h-[38px] min-w-0 items-center justify-center gap-1.5 rounded-[9px] text-[13px] font-semibold transition-colors duration-150 ease-out",
                t.value === current ? "text-foreground" : "text-muted-foreground",
                FOCUS_RING
              )}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }
);
SegmentPicker.displayName = "SegmentPicker";

export { SegmentPicker };
