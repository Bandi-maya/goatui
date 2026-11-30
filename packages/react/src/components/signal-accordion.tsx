"use client";

import * as React from "react";
import { cn, motion, Reveal, headBase, useIds, useSingleOpen, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface SignalItem extends AccordionEntry {
  /** Leading icon. */
  icon?: React.ReactNode;
  /** Count shown in the badge. */
  badge?: number;
}

export interface SignalAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly SignalItem[];
}

/** Icon rows with live count badges. The badge pops with a spring when its row toggles. */
const SignalAccordion = React.forwardRef<HTMLDivElement, SignalAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-2", className)} {...props}>
        {items.map((r) => {
          const open = d.isOpen(r.value);
          return (
            <div key={r.value} className={cn("rounded-xl border bg-card text-card-foreground transition-colors", open ? "border-primary/50" : "border-border")}>
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-3")}>
                  {r.icon && <span className="grid h-8 w-8 place-items-center rounded-lg bg-muted text-foreground">{r.icon}</span>}
                  <span className="flex-1">{r.title}</span>
                  {r.badge !== undefined && (
                    <motion.span key={String(open)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 700, damping: 18 }} className="grid min-w-6 place-items-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                      {r.badge}
                    </motion.span>
                  )}
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <p className="px-3 pb-3 pl-14 text-sm leading-relaxed text-muted-foreground">{r.content}</p>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
SignalAccordion.displayName = "SignalAccordion";

export { SignalAccordion };
