"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, type SingleOpenProps } from "../lib/accordion-kit";

export interface ChipCloudGroup {
  value: string;
  title: string;
  chips: readonly string[];
}

export interface ChipCloudAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  groups: readonly ChipCloudGroup[];
}

/** Rows open into a cloud of chips that pop in one after another. */
const ChipCloudAccordion = React.forwardRef<HTMLDivElement, ChipCloudAccordionProps>(
  ({ groups, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-2", className)} {...props}>
        {groups.map((g) => {
          const open = d.isOpen(g.value);
          return (
            <div key={g.value} className={cn("rounded-xl border bg-card text-card-foreground transition-colors", open ? "border-primary/50" : "border-border")}>
              <h3>
                <button type="button" id={ids.h(g.value)} aria-expanded={open} aria-controls={ids.p(g.value)} onClick={() => d.toggle(g.value)} className={cn(headBase, "px-4")}>
                  <span className="flex-1">{g.title}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">{g.chips.length}</span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(g.value)} labelledBy={ids.h(g.value)}>
                <motion.div initial="closed" animate="open" variants={{ open: { transition: { staggerChildren: 0.04 } }, closed: {} }} className="flex flex-wrap gap-2 px-4 pb-4">
                  {g.chips.map((c) => (
                    <motion.span key={c} variants={{ open: { opacity: 1, scale: 1, y: 0 }, closed: { opacity: 0, scale: 0.6, y: 6 } }} transition={t(SPRING_SNAP)} className="rounded-full border border-border bg-muted px-3 py-1 text-xs text-foreground">
                      {c}
                    </motion.span>
                  ))}
                </motion.div>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
ChipCloudAccordion.displayName = "ChipCloudAccordion";

export { ChipCloudAccordion };
