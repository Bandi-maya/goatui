"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_LOOSE, headBase, useIds, useSingleOpen, useT, type SingleOpenProps } from "../lib/accordion-kit";

export interface ProgressAccordionItem {
  value: string;
  title: string;
  /** Percent from 0 to 100. */
  percent: number;
  /** Label and value pairs listed when open. */
  breakdown: readonly (readonly [string, string])[];
}

export interface ProgressAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly ProgressAccordionItem[];
}

/** Each header carries a bar that fills with a spring when its section opens. */
const ProgressAccordion = React.forwardRef<HTMLDivElement, ProgressAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {items.map((r) => {
          const open = d.isOpen(r.value);
          const pct = Math.max(0, Math.min(100, r.percent));
          return (
            <div key={r.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-4")}>
                  <span className="w-24 shrink-0">{r.title}</span>
                  <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${r.title} progress`}>
                    <motion.span animate={{ scaleX: open ? pct / 100 : 0.04 }} transition={t(SPRING_LOOSE)} style={{ originX: 0 }} className="absolute inset-0 rounded-full bg-primary" />
                  </span>
                  <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{pct}%</span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <ul className="space-y-1 px-4 pb-4">
                  {r.breakdown.map(([k, v]) => (
                    <li key={k} className="flex justify-between text-sm text-muted-foreground">
                      <span>{k}</span>
                      <span className="tabular-nums text-foreground">{v}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
ProgressAccordion.displayName = "ProgressAccordion";

export { ProgressAccordion };
