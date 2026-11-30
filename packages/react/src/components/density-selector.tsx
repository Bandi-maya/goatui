"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export type Density = "comfortable" | "compact";

export interface DensitySelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: Density;
  defaultValue?: Density;
  onChange?: (density: Density) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

function MockRows({ density }: { density: Density }) {
  const gap = density === "compact" ? "gap-0.5" : "gap-1.5";
  const pad = density === "compact" ? "py-1" : "py-2";
  const rows = density === "compact" ? 5 : 3;
  return (
    <div className={cn("flex flex-col rounded-lg border border-border bg-muted/30 p-2", gap)} aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={cn("flex items-center gap-1.5 rounded bg-card px-1.5 shadow-sm", pad)}>
          <span className={cn("rounded-full bg-foreground/15", density === "compact" ? "h-3 w-3" : "h-4 w-4")} />
          <span className="h-1.5 flex-1 rounded-full bg-foreground/10" />
        </div>
      ))}
    </div>
  );
}

const DensitySelector = React.forwardRef<HTMLDivElement, DensitySelectorProps>(
  ({ value, defaultValue = "comfortable", onChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [internal, setInternal] = React.useState<Density>(defaultValue);
    const active = value ?? internal;

    const pick = (d: Density) => {
      setInternal(d);
      onChange?.(d);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <p className="text-sm font-semibold tracking-tight">Density</p>
        <p className="mt-0.5 text-xs text-muted-foreground">How much breathing room lists and tables get.</p>
        <div role="radiogroup" aria-label="Density" className="mt-3 grid grid-cols-2 gap-3">
          {(["comfortable", "compact"] as const).map((d) => {
            const isActive = d === active;
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => pick(d)}
                className={cn("relative rounded-xl border-2 p-2 text-left transition-colors", isActive ? "border-primary bg-primary/[0.04]" : "border-border hover:border-muted-foreground/40")}
              >
                <MockRows density={d} />
                <span className="mt-2 block text-xs font-medium capitalize">{d}</span>
                <span className="block text-[11px] text-muted-foreground">{d === "compact" ? "More rows on screen" : "Roomier, easier to scan"}</span>
                {isActive ? (
                  <motion.span layoutId={reduce ? undefined : "density-check"} className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" aria-hidden />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
DensitySelector.displayName = "DensitySelector";

export { DensitySelector };
