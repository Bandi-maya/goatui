"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, KitIcon, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface LedgerAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly AccordionEntry[];
}

/** Classic single-open accordion with hairline rows and a spring chevron. */
const LedgerAccordion = React.forwardRef<HTMLDivElement, LedgerAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {items.map((it) => {
          const open = d.isOpen(it.value);
          return (
            <div key={it.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(it.value)} aria-expanded={open} aria-controls={ids.p(it.value)} onClick={() => d.toggle(it.value)} className={cn(headBase, "justify-between px-4 py-2")}>
                  <span>{it.title}</span>
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="chevron" />
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(it.value)} labelledBy={ids.h(it.value)}>
                <div className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{it.content}</div>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
LedgerAccordion.displayName = "LedgerAccordion";

export { LedgerAccordion };
