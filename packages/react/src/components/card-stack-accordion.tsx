"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, SPRING_SOFT, SPRING_LOOSE, headBase, useIds, useMultiOpen, useT, KitIcon, type MultiOpenProps } from "../lib/accordion-kit";

export interface CardStackItem {
  value: string;
  title: string;
  /** Small label above the title. */
  tag?: string;
  /** Lines that stagger in when the card opens. */
  lines: readonly string[];
}

export interface CardStackAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, MultiOpenProps {
  items: readonly CardStackItem[];
}

/** Bordered cards that lift when opened and stagger their lines in. Several can be open. */
const CardStackAccordion = React.forwardRef<HTMLDivElement, CardStackAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useMultiOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-3", className)} {...props}>
        {items.map((c) => {
          const open = d.isOpen(c.value);
          return (
            <motion.div key={c.value} animate={{ y: open ? -4 : 0 }} transition={t(SPRING_SOFT)} className={cn("rounded-xl border border-border bg-card text-card-foreground transition-shadow duration-200", open ? "shadow-lg" : "shadow-sm")}>
              <h3>
                <button type="button" id={ids.h(c.value)} aria-expanded={open} aria-controls={ids.p(c.value)} onClick={() => d.toggle(c.value)} className={cn(headBase, "px-4")}>
                  {c.tag && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{c.tag}</span>}
                  <span className="flex-1">{c.title}</span>
                  <motion.span animate={{ rotate: open ? 45 : 0 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="plus" />
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(c.value)} labelledBy={ids.h(c.value)}>
                <motion.ul initial="closed" animate="open" variants={{ open: { transition: { staggerChildren: 0.06 } }, closed: {} }} className="space-y-2 px-4 pb-4">
                  {c.lines.map((l) => (
                    <motion.li key={l} variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: -12 } }} transition={t(SPRING_LOOSE)} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <KitIcon name="check" size={14} className="mt-0.5 shrink-0 text-primary" />
                      {l}
                    </motion.li>
                  ))}
                </motion.ul>
              </Reveal>
            </motion.div>
          );
        })}
      </div>
    );
  }
);
CardStackAccordion.displayName = "CardStackAccordion";

export { CardStackAccordion };
