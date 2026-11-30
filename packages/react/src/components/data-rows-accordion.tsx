"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, type SingleOpenProps } from "../lib/accordion-kit";

export interface DataRow {
  value: string;
  name: string;
  /** Main figure, shown in tabular numerals. */
  figure: string;
  /** Change label, for example "+12%". */
  delta?: string;
  /** Colours the delta as an increase when true and a decrease when false. */
  up?: boolean;
  /** Label and value pairs in the detail grid. */
  cells: readonly (readonly [string, string])[];
}

export interface DataRowsAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  rows: readonly DataRow[];
}

/** Table-like rows with tabular numerals. A row springs open into a detail grid. */
const DataRowsAccordion = React.forwardRef<HTMLDivElement, DataRowsAccordionProps>(
  ({ rows, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {rows.map((r) => {
          const open = d.isOpen(r.value);
          return (
            <div key={r.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-4")}>
                  <span className="flex-1">{r.name}</span>
                  <span className="text-sm tabular-nums">{r.figure}</span>
                  {r.delta && (
                    <motion.span animate={{ scale: open ? 1.1 : 1 }} transition={t(SPRING_SNAP)} className={cn("w-14 text-right text-xs tabular-nums", r.up ? "text-primary" : "text-destructive")}>
                      {r.delta}
                    </motion.span>
                  )}
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <div className="grid grid-cols-3 gap-2 px-4 pb-4">
                  {r.cells.map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-muted p-2">
                      <span className="block text-[11px] text-muted-foreground">{k}</span>
                      <span className="text-sm font-medium tabular-nums">{v}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
DataRowsAccordion.displayName = "DataRowsAccordion";

export { DataRowsAccordion };
