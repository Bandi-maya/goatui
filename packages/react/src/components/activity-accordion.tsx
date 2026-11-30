"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_LOOSE, headBase, useIds, useSingleOpen, useT, type SingleOpenProps } from "../lib/accordion-kit";

export interface ActivityDay {
  value: string;
  day: string;
  /** Shows a live pulse beside the day. */
  live?: boolean;
  entries: readonly { time: string; text: string }[];
}

export interface ActivityAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  days: readonly ActivityDay[];
}

/** Day groups with a live pulse on today. Opening springs the entries in one by one. */
const ActivityAccordion = React.forwardRef<HTMLDivElement, ActivityAccordionProps>(
  ({ days, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {days.map((g) => {
          const open = d.isOpen(g.value);
          return (
            <div key={g.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(g.value)} aria-expanded={open} aria-controls={ids.p(g.value)} onClick={() => d.toggle(g.value)} className={cn(headBase, "px-4")}>
                  <span>{g.day}</span>
                  {g.live && <motion.span role="img" aria-label="live" animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }} transition={t({ duration: 1.6, repeat: Infinity, ease: "easeInOut" })} className="h-2 w-2 rounded-full bg-primary" />}
                  <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">{g.entries.length}</span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(g.value)} labelledBy={ids.h(g.value)}>
                <motion.ul initial="closed" animate="open" variants={{ open: { transition: { staggerChildren: 0.05 } }, closed: {} }} className="space-y-2 px-4 pb-4">
                  {g.entries.map((e) => (
                    <motion.li key={e.time + e.text} variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: 0, y: -8 } }} transition={t(SPRING_LOOSE)} className="flex gap-3 text-sm">
                      <span className="w-12 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{e.time}</span>
                      <span className="text-muted-foreground">{e.text}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
ActivityAccordion.displayName = "ActivityAccordion";

export { ActivityAccordion };
