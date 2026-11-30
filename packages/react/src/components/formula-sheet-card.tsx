"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FormulaItem {
  label: string;
  formula: string;
}

export interface FormulaSheetCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  subject?: string;
  topic?: string;
  items?: FormulaItem[];
}

const DEMO: FormulaItem[] = [
  { label: "Discriminant", formula: "b\u00B2 \u2212 4ac" },
  { label: "Roots", formula: "x = (\u2212b \u00B1 \u221A\u0394) / 2a" },
  { label: "Sum of roots", formula: "\u2212b / a" },
];

/** Formula sheet card: key formulas for one topic. */
export const FormulaSheetCard = React.forwardRef<HTMLDivElement, FormulaSheetCardProps>(function FormulaSheetCard(
  { className, subject = "Maths", topic = "Quadratics", items = DEMO, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{topic}</p>
      <p className="break-words text-xs text-muted-foreground">{subject} formula sheet</p>
      <dl className="mt-2 space-y-1.5">
        {items.map((f) => (
          <div key={f.label} className="flex items-baseline justify-between gap-3 rounded-md bg-muted px-2.5 py-1.5">
            <dt className="min-w-0 break-words text-xs text-muted-foreground">{f.label}</dt>
            <dd className="shrink-0 font-mono text-xs font-medium text-foreground">{f.formula}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
