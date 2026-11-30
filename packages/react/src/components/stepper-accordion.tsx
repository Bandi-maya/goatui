"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, SPRING_SOFT, headBase, useIds, useT, KitIcon, type AccordionEntry } from "../lib/accordion-kit";

export interface StepperAccordionProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "defaultValue" | "onChange"> {
  steps: readonly AccordionEntry[];
  /** Controlled active step index. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
}

/** Numbered steps on a rail. The active circle fills and the connector draws as you advance. */
const StepperAccordion = React.forwardRef<HTMLOListElement, StepperAccordionProps>(
  ({ steps, value, defaultValue = 0, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const active = value ?? inner;
    const ids = useIds();
    const t = useT();
    const go = (i: number) => {
      if (value === undefined) setInner(i);
      onValueChange?.(i);
    };
    return (
      <ol ref={ref} className={cn("w-full space-y-1 text-foreground", className)} {...props}>
        {steps.map((s, i) => {
          const open = active === i;
          const done = active > i;
          return (
            <li key={s.value} className="relative pl-0">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-[-4px] left-[17px] top-[34px] w-0.5 bg-border">
                  <motion.span animate={{ scaleY: done ? 1 : 0 }} transition={t(SPRING_SOFT)} style={{ originY: 0 }} className="block h-full w-full bg-primary" />
                </span>
              )}
              <h3>
                <button type="button" id={ids.h(i)} aria-expanded={open} aria-controls={ids.p(i)} aria-current={open ? "step" : undefined} onClick={() => go(i)} className={cn(headBase, "py-1")}>
                  <motion.span animate={{ scale: open ? 1.12 : 1 }} transition={t(SPRING_SNAP)} className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border text-xs font-semibold", open || done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground")}>
                    {done ? <KitIcon name="check" size={14} /> : i + 1}
                  </motion.span>
                  {s.title}
                </button>
              </h3>
              <Reveal open={open} id={ids.p(i)} labelledBy={ids.h(i)}>
                <p className="pb-3 pl-12 pr-2 text-sm leading-relaxed text-muted-foreground">{s.content}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    );
  }
);
StepperAccordion.displayName = "StepperAccordion";

export { StepperAccordion };
