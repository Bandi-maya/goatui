"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export type ProgressListTone = "primary" | "success" | "warning" | "destructive";

export interface ProgressListItem {
  label: string;
  /** 0 to 100. */
  value: number;
  tone?: ProgressListTone;
}

export interface ProgressListProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Rows to show. */
  items: ProgressListItem[];
  /** Delay between rows in seconds. */
  stagger?: number;
}

const TONE: Record<ProgressListTone, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Labelled progress rows whose bars fill in a stagger. */
export const ProgressList = React.forwardRef<HTMLDivElement, ProgressListProps>(
  ({ items, stagger = 0.11, className, ...props }, ref) => (
    <div ref={ref} className={cn("grid w-full max-w-80 gap-3.5", className)} {...props}>
      {items.map((it, i) => {
        const v = Math.max(0, Math.min(100, it.value));
        return (
          <div key={it.label}>
            <div className="mb-1.5 flex items-baseline justify-between text-xs">
              <span className="font-medium text-foreground">{it.label}</span>
              <b className="tabular-nums text-muted-foreground">{v}%</b>
            </div>
            <div role="progressbar" aria-label={it.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="h-2 overflow-hidden rounded-full bg-muted">
              <motion.span
                className={cn("block h-full w-full origin-left rounded-full", TONE[it.tone ?? "primary"])}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: v / 100 }}
                transition={{ ...springSoft, delay: i * stagger }}
              />
            </div>
          </div>
        );
      })}
    </div>
  )
);
ProgressList.displayName = "ProgressList";
