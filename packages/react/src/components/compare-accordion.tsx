"use client";

import * as React from "react";
import { cn, Reveal, headBase, useIds, useSingleOpen, KitIcon, type SingleOpenProps } from "../lib/accordion-kit";

export interface CompareRow {
  label: string;
  /** One flag per column, in the same order as `columns`. */
  included: readonly boolean[];
}

export interface CompareGroup {
  value: string;
  title: string;
  rows: readonly CompareRow[];
}

export interface CompareAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  /** Column names, for example plans. */
  columns: readonly string[];
  groups: readonly CompareGroup[];
}

/** Feature groups that open to a check and cross grid, with a count of included features. */
const CompareAccordion = React.forwardRef<HTMLDivElement, CompareAccordionProps>(
  ({ columns, groups, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const grid = { gridTemplateColumns: `1fr repeat(${columns.length}, 56px)` };
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        <div aria-hidden="true" style={grid} className="grid border-b border-border px-4 py-2 text-xs font-medium text-muted-foreground">
          <span />
          {columns.map((c) => (
            <span key={c} className="text-center">{c}</span>
          ))}
        </div>
        {groups.map((g) => {
          const open = d.isOpen(g.value);
          const count = g.rows.filter((r) => r.included.some(Boolean)).length;
          return (
            <div key={g.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(g.value)} aria-expanded={open} aria-controls={ids.p(g.value)} onClick={() => d.toggle(g.value)} className={cn(headBase, "px-4")}>
                  <span className="flex-1">{g.title}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{count} features</span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(g.value)} labelledBy={ids.h(g.value)}>
                <ul className="px-4 pb-3">
                  {g.rows.map((r) => (
                    <li key={r.label} style={grid} className="grid items-center py-1.5 text-sm text-muted-foreground">
                      <span>{r.label}</span>
                      {columns.map((c, i) => (
                        <span key={c} aria-label={r.included[i] ? `Included in ${c}` : `Not in ${c}`} className={cn("mx-auto grid h-5 w-5 place-items-center rounded-full", r.included[i] ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                          <KitIcon name={r.included[i] ? "check" : "x"} size={12} />
                        </span>
                      ))}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
CompareAccordion.displayName = "CompareAccordion";

export { CompareAccordion };
