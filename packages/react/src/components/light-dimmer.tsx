"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { LightbulbIcon } from "../lib/icons";

export type ColorTemperature = "warm" | "neutral" | "cool";

export interface LightDimmerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  brightness?: number;
  temperature?: ColorTemperature;
  onBrightnessChange?: (brightness: number) => void;
  onTemperatureChange?: (temperature: ColorTemperature) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const TEMPS: { id: ColorTemperature; label: string; kelvin: string }[] = [
  { id: "warm", label: "Warm", kelvin: "2700K" },
  { id: "neutral", label: "Neutral", kelvin: "4000K" },
  { id: "cool", label: "Cool", kelvin: "6500K" },
];

const LightDimmer = React.forwardRef<HTMLDivElement, LightDimmerProps>(
  ({ name = "Ceiling light", brightness = 65, temperature = "warm", onBrightnessChange, onTemperatureChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [level, setLevel] = React.useState(brightness);
    const [temp, setTemp] = React.useState<ColorTemperature>(temperature);

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[300px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", level > 0 ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground")}>
              <LightbulbIcon className="h-4 w-4" />
            </span>
            {name}
          </span>
          <motion.span
            key={level}
            initial={reduce ? false : { opacity: 0.5 }}
            animate={{ opacity: 1 }}
            className="text-sm font-bold tabular-nums"
          >
            {level}%
          </motion.span>
        </div>
        <div className="relative mt-3">
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-warning"
              animate={{ width: `${level}%` }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={level}
            aria-label="Brightness"
            onChange={(e) => {
              const next = Number(e.target.value);
              setLevel(next);
              onBrightnessChange?.(next);
            }}
            className="absolute inset-0 h-2 w-full cursor-pointer opacity-0"
          />
        </div>
        <div className="mt-3" role="radiogroup" aria-label="Color temperature">
          <div className="flex gap-1 rounded-xl bg-muted p-1">
            {TEMPS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={temp === t.id}
                onClick={() => {
                  setTemp(t.id);
                  onTemperatureChange?.(t.id);
                }}
                className={cn(
                  "flex-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors",
                  temp === t.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t.label}
                <span className="block text-[9px] text-muted-foreground">{t.kelvin}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
LightDimmer.displayName = "LightDimmer";

export { LightDimmer };
