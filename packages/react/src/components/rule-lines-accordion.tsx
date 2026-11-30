"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface RuleLinesAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly AccordionEntry[];
}

/** Minimal hairline list. Index numerals in mono, a plus that morphs to a minus. */
const RuleLinesAccordion = React.forwardRef<HTMLDivElement, RuleLinesAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full border-t border-border text-foreground", className)} {...props}>
        {items.map((it, i) => {
          const open = d.isOpen(it.value);
          return (
            <div key={it.value} className="border-b border-border">
              <h3>
                <button type="button" id={ids.h(it.value)} aria-expanded={open} aria-controls={ids.p(it.value)} onClick={() => d.toggle(it.value)} className={cn(headBase, "py-2")}>
                  <span className="w-7 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-base">{it.title}</span>
                  <span aria-hidden="true" className="relative h-3.5 w-3.5">
                    <motion.i animate={{ rotate: open ? 180 : 90 }} transition={t(SPRING_SNAP)} className="absolute left-0 top-1/2 h-px w-full bg-foreground" />
                    <i className="absolute left-0 top-1/2 h-px w-full bg-foreground" />
                  </span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(it.value)} labelledBy={ids.h(it.value)}>
                <p className="pb-4 pl-10 pr-6 text-sm leading-relaxed text-muted-foreground">{it.content}</p>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
RuleLinesAccordion.displayName = "RuleLinesAccordion";

export { RuleLinesAccordion };
