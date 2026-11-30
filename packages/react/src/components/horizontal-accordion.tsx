"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, SPRING_SOFT, SPRING_LOOSE, focusRing, useIds, useT } from "../lib/accordion-kit";

export interface HorizontalPanel {
  value: string;
  /** Short key shown when collapsed. */
  key: string;
  title: string;
  description: React.ReactNode;
}

export interface HorizontalAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  panels: readonly HorizontalPanel[];
  /** Controlled open panel value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** Panels grow sideways with a spring and the open one reveals its copy. Stacks vertically on narrow widths. */
const HorizontalAccordion = React.forwardRef<HTMLDivElement, HorizontalAccordionProps>(
  ({ panels, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? panels[0]?.value);
    const current = value ?? inner;
    const ids = useIds();
    const t = useT();
    const pick = (v: string) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    return (
      <div ref={ref} role="group" className={cn("flex w-full flex-col gap-2 sm:h-40 sm:flex-row", className)} {...props}>
        {panels.map((p) => {
          const open = current === p.value;
          return (
            <motion.button
              key={p.value}
              type="button"
              id={ids.h(p.value)}
              aria-expanded={open}
              aria-controls={ids.p(p.value)}
              onClick={() => pick(p.value)}
              animate={{ flexGrow: open ? 3.2 : 1 }}
              transition={t(SPRING_SOFT)}
              style={{ flexBasis: 0 }}
              className={cn("flex min-h-11 min-w-0 flex-col items-start justify-between gap-2 overflow-hidden rounded-xl border p-3 text-left active:scale-[0.99]", open ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground", focusRing)}
            >
              <span className={cn("grid h-7 w-7 place-items-center rounded-lg text-xs font-semibold", open ? "bg-primary-foreground/20" : "bg-muted")}>{p.key}</span>
              <span className="text-sm font-semibold">{p.title}</span>
              <AnimatePresence>
                {open && (
                  <motion.span id={ids.p(p.value)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={t(SPRING_LOOSE)} className="text-xs opacity-90">
                    {p.description}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    );
  }
);
HorizontalAccordion.displayName = "HorizontalAccordion";

export { HorizontalAccordion };
