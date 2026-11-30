"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface FunnelStep {
  label: string;
  value: number;
}
export interface FunnelStepBarProps extends Omit<LoaderBaseProps, "children"> {
  steps: FunnelStep[];
}

/** Horizontal funnel: each bar is sized against the first step, with conversion from the previous step. */
export const FunnelStepBar = React.forwardRef<HTMLDivElement, FunnelStepBarProps>(({ steps, className, label = "Funnel", ...props }, ref) => {
  const top = Math.max(1, steps[0]?.value ?? 1);
  return (
    <ol ref={ref as React.Ref<HTMLOListElement>} aria-label={label} className={cn("m-0 box-border grid w-full max-w-md list-none gap-2 p-0", className)} {...(props as React.HTMLAttributes<HTMLOListElement>)}>
      {steps.map((s, i) => {
        const prev = i > 0 ? steps[i - 1].value : null;
        const conv = prev ? Math.round((s.value / prev) * 100) : null;
        return (
          <li key={s.label} className="grid gap-1">
            <span className="flex items-baseline justify-between text-xs">
              <span className="font-medium text-foreground">{s.label}</span>
              <span className="tabular-nums text-muted-foreground">{s.value.toLocaleString("en-US")}{conv !== null && <span className="ml-2 text-foreground">{conv}%<span className="sr-only"> of previous step</span></span>}</span>
            </span>
            <span className="relative h-5 overflow-hidden rounded-md bg-muted" aria-hidden="true">
              <motion.span className="absolute inset-y-0 left-0 w-full origin-left rounded-md bg-primary" style={{ opacity: 1 - i * 0.12 }} initial={{ scaleX: 0 }} animate={{ scaleX: s.value / top }} transition={{ ...springSoft, delay: i * 0.06 }} />
            </span>
          </li>
        );
      })}
    </ol>
  );
});
FunnelStepBar.displayName = "FunnelStepBar";
