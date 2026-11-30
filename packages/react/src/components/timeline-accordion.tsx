"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, SPRING_SOFT, SPRING_LOOSE, headBase, useIds, useSingleOpen, useT, type AccordionEntry, type SingleOpenProps } from "../lib/accordion-kit";

export interface TimelineItem extends AccordionEntry {
  /** Date or time label shown beside the rail. */
  date: string;
}

export interface TimelineAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  items: readonly TimelineItem[];
}

/** A dated rail. Opening an entry draws its rail segment and slides the body in. */
const TimelineAccordion = React.forwardRef<HTMLDivElement, TimelineAccordionProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full text-foreground", className)} {...props}>
        {items.map((e) => {
          const open = d.isOpen(e.value);
          return (
            <div key={e.value} className="flex gap-3">
              <span aria-hidden="true" className="relative flex w-4 shrink-0 justify-center">
                <span className="absolute inset-y-0 w-0.5 bg-border" />
                <motion.span animate={{ scaleY: open ? 1 : 0 }} transition={t(SPRING_SOFT)} style={{ originY: 0 }} className="absolute inset-y-0 w-0.5 bg-primary" />
                <motion.span animate={{ scale: open ? 1.35 : 1 }} transition={t(SPRING_SNAP)} className={cn("relative top-4 h-2.5 w-2.5 rounded-full border-2 bg-card", open ? "border-primary bg-primary" : "border-border")} />
              </span>
              <div className="min-w-0 flex-1">
                <h3>
                  <button type="button" id={ids.h(e.value)} aria-expanded={open} aria-controls={ids.p(e.value)} onClick={() => d.toggle(e.value)} className={cn(headBase, "py-2")}>
                    <span className="w-14 shrink-0 font-mono text-xs text-muted-foreground">{e.date}</span>
                    <span>{e.title}</span>
                  </button>
                </h3>
                <Reveal open={open} id={ids.p(e.value)} labelledBy={ids.h(e.value)}>
                  <motion.p initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={t(SPRING_LOOSE)} className="pb-3 pl-[68px] text-sm leading-relaxed text-muted-foreground">
                    {e.content}
                  </motion.p>
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
TimelineAccordion.displayName = "TimelineAccordion";

export { TimelineAccordion };
