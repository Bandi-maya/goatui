"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export type ComparisonCellValue = string | boolean | React.ReactNode;

export interface ComparisonColumn {
  id: string;
  name: string;
  /** e.g. "Most popular" */
  note?: string;
}

export interface ComparisonRow {
  label: string;
  values: ComparisonCellValue[];
}

export interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

export interface ComparisonSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  description?: string;
  caption?: string;
  columns?: ComparisonColumn[];
  groups?: ComparisonGroup[];
}

function Cell({ value }: { value: ComparisonCellValue }) {
  if (value === true) {
    return (
      <>
        <span aria-hidden className="mx-auto inline-flex text-primary"><TickIcon /></span>
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false || value == null) {
    return (
      <>
        <span aria-hidden className="text-muted-foreground/60">&mdash;</span>
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <>{value}</>;
}

/** Migration of gallery comparison-1 (goat-blocks): grouped feature matrix with sticky-accessible table semantics. Blue accent converted to primary token. */
export const ComparisonSection = React.forwardRef<HTMLElement, ComparisonSectionProps>(function ComparisonSection(
  { className, title = "Compare plans", description, caption = "Plans compared", columns = [], groups = [], ...props }, ref
) {
  const captionId = React.useId();
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 text-lg text-pretty text-muted-foreground">{description}</p>}
        </div>
        <div role="region" aria-labelledby={captionId} tabIndex={0} className={cn("relative mt-10 overflow-x-auto rounded-lg border border-border", FOCUS_RING)}>
          <table className="w-full min-w-xl text-sm">
            <caption id={captionId} className="sr-only">{caption}</caption>
            <thead>
              <tr>
                <td className="w-2/5 px-4 py-3" />
                {columns.map((c) => (
                  <th key={c.id} scope="col" className="px-4 py-3 text-center font-semibold text-foreground">
                    {c.name}
                    {c.note && <span className="mt-1 block text-xs font-normal text-primary">{c.note}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.title}>
                <tr className="bg-muted">
                  <th scope="colgroup" colSpan={columns.length + 1} className="px-4 py-2 text-start font-semibold text-foreground">{g.title}</th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 text-start font-medium text-foreground">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-4 py-3 text-center text-muted-foreground"><Cell value={v} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
});
