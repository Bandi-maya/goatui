"use client";

import * as React from "react";
import { cn, motion, Reveal, headBase, useIds, useMultiOpen, type MultiOpenProps } from "../lib/accordion-kit";

export type StatusTone = "primary" | "muted" | "destructive";

export interface StatusGroup {
  value: string;
  title: string;
  tone?: StatusTone;
  items: readonly string[];
}

export interface StatusBoardAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, MultiOpenProps {
  groups: readonly StatusGroup[];
}

const dot: Record<StatusTone, string> = { primary: "bg-primary", muted: "bg-muted-foreground", destructive: "bg-destructive" };
const ring: Record<StatusTone, string> = { primary: "border-primary text-primary", muted: "border-muted-foreground text-muted-foreground", destructive: "border-destructive text-destructive" };

/** Status groups as accordions. Each count badge pops with a spring when its group opens or closes. */
const StatusBoardAccordion = React.forwardRef<HTMLDivElement, StatusBoardAccordionProps>(
  ({ groups, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useMultiOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-2", className)} {...props}>
        {groups.map((g) => {
          const open = d.isOpen(g.value);
          const tone = g.tone ?? "primary";
          return (
            <div key={g.value} className="rounded-xl border border-border bg-card text-card-foreground">
              <h3>
                <button type="button" id={ids.h(g.value)} aria-expanded={open} aria-controls={ids.p(g.value)} onClick={() => d.toggle(g.value)} className={cn(headBase, "px-4")}>
                  <span className={cn("h-2.5 w-2.5 rounded-full", dot[tone])} aria-hidden="true" />
                  <span className="flex-1">{g.title}</span>
                  <motion.span key={String(open)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 640, damping: 20 }} className={cn("min-w-6 rounded-full border px-1.5 text-center text-xs font-semibold tabular-nums", ring[tone])}>
                    {g.items.length}
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(g.value)} labelledBy={ids.h(g.value)}>
                <ul className="space-y-1.5 px-4 pb-4">
                  {g.items.map((x) => (
                    <li key={x} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className={cn("h-1.5 w-1.5 rounded-full", dot[tone])} aria-hidden="true" />
                      {x}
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
StatusBoardAccordion.displayName = "StatusBoardAccordion";

export { StatusBoardAccordion };
