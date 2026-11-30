"use client";

import * as React from "react";
import { cn, Reveal, headBase, useIds, useSingleOpen, type SingleOpenProps } from "../lib/accordion-kit";

export interface SpecRow {
  value: string;
  label: string;
  /** Short value shown beside the label. */
  summary: string;
  detail: React.ReactNode;
}

export interface SpecSheetAccordionProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "defaultValue" | "onChange">, SingleOpenProps {
  rows: readonly SpecRow[];
}

/** Definition-list rows. The value column opens into full detail on a hairline grid. */
const SpecSheetAccordion = React.forwardRef<HTMLDListElement, SpecSheetAccordionProps>(
  ({ rows, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    return (
      <dl ref={ref} className={cn("w-full border-t border-border text-foreground", className)} {...props}>
        {rows.map((s) => {
          const open = d.isOpen(s.value);
          return (
            <div key={s.value} className="border-b border-border">
              <dt>
                <button type="button" id={ids.h(s.value)} aria-expanded={open} aria-controls={ids.p(s.value)} onClick={() => d.toggle(s.value)} className={cn(headBase, "grid grid-cols-[96px_1fr] gap-3 py-2")}>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</span>
                  <span className={cn("text-sm", open && "text-primary")}>{s.summary}</span>
                </button>
              </dt>
              <Reveal open={open} id={ids.p(s.value)} labelledBy={ids.h(s.value)}>
                <dd className="m-0 pb-4 pl-[108px] text-sm leading-relaxed text-muted-foreground">{s.detail}</dd>
              </Reveal>
            </div>
          );
        })}
      </dl>
    );
  }
);
SpecSheetAccordion.displayName = "SpecSheetAccordion";

export { SpecSheetAccordion };
