"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, SPRING_LOOSE, headBase, useIds, useSingleOpen, useT, KitIcon, type SingleOpenProps } from "../lib/accordion-kit";

export interface MasterDetailItem {
  value: string;
  title: string;
  category?: string;
  detail: React.ReactNode;
}

export interface MasterDetailAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly MasterDetailItem[];
}

/** Pick a row and its detail springs open beneath, pushing the rows below down. */
const MasterDetailAccordion = React.forwardRef<HTMLDivElement, MasterDetailAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {items.map((r) => {
          const open = d.isOpen(r.value);
          return (
            <div key={r.value} className={cn("relative border-b border-border last:border-b-0", open && "bg-muted/50")}>
              <motion.span aria-hidden="true" animate={{ scaleY: open ? 1 : 0 }} transition={t(SPRING_SNAP)} className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-4")}>
                  <span className="flex-1">{r.title}</span>
                  {r.category && <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{r.category}</span>}
                  <motion.span animate={{ rotate: open ? 90 : 0 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="chevron" size={13} className="-rotate-90" />
                  </motion.span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <motion.p initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={t(SPRING_LOOSE)} className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">
                  {r.detail}
                </motion.p>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
MasterDetailAccordion.displayName = "MasterDetailAccordion";

export { MasterDetailAccordion };
