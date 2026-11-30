"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface UsageMeter {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit?: string;
}

export interface UsageMeterPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  meters: readonly UsageMeter[];
  /** Share of the limit at which a meter is called out. */
  warnAt?: number;
  /** Heading of the panel. */
  heading?: string;
  onUpgrade?: (id: string) => void;
}

/** Plan usage as stacked meters. Past the warn point a meter says how much is left, and over the limit it offers an upgrade. */
const UsageMeterPanel = React.forwardRef<HTMLDivElement, UsageMeterPanelProps>(({ meters, warnAt = 0.8, heading = "Usage", onUpgrade, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="mb-3 text-sm font-medium text-foreground">{heading}</p>
      <ul className="flex flex-col gap-4">
        {meters.map((m) => {
          const ratio = m.limit > 0 ? m.used / m.limit : 0;
          const over = ratio > 1, warn = ratio >= warnAt;
          const u = m.unit ? ` ${m.unit}` : "";
          return (
            <li key={m.id}>
              <div className="flex items-baseline justify-between gap-2 text-sm"><span className="text-foreground">{m.label}</span><span className="tabular-nums text-muted-foreground">{m.used.toLocaleString()} / {m.limit.toLocaleString()}{u}</span></div>
              <div role="progressbar" aria-label={m.label} aria-valuemin={0} aria-valuemax={m.limit} aria-valuenow={Math.min(m.used, m.limit)} className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <motion.div className={cn("h-full rounded-full", over ? "bg-destructive" : warn ? "bg-foreground" : "bg-primary")} initial={false} animate={{ width: `${Math.min(ratio, 1) * 100}%` }} transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.32, 0.72, 0, 1] }} />
              </div>
              {warn && <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground"><span>{over ? `${(m.used - m.limit).toLocaleString()}${u} over the limit` : `${(m.limit - m.used).toLocaleString()}${u} left`}</span>{over && onUpgrade && <button type="button" onClick={() => onUpgrade(m.id)} className="h-8 rounded-md border border-border px-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Upgrade</button>}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
UsageMeterPanel.displayName = "UsageMeterPanel";

export { UsageMeterPanel };
