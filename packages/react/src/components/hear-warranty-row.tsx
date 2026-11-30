"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearWarrantyTerm {
  id: string;
  /** What it covers, for example Parts and repairs. */
  name: string;
  /** End date as written. */
  endsOn: string;
  /** Whole days left, from the parent. Negative means ended. */
  daysLeft: number;
}

export interface HearWarrantyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Warranty terms. */
  terms: HearWarrantyTerm[];
  /** Days left at or below which the state is a warning. Defaults to 60. */
  warnWithinDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hearing aid warranty term row. Each term has what it covers, the end date and a state in words (Covered, 214 days left, Ends in 20 days, Ends today, Ended 3 days ago) with a frame from the plain, warning and destructive tokens. A line counts the terms still running. The parent supplies the days. */
const HearWarrantyRow = React.forwardRef<HTMLDivElement, HearWarrantyRowProps>(({ terms, warnWithinDays = 60, className, ...props }, ref) => {
  const live = terms.filter((t) => t.daysLeft >= 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {terms.map((t) => {
          const tone = t.daysLeft < 0 ? "destructive" : t.daysLeft <= warnWithinDays ? "warning" : "plain";
          const word = t.daysLeft < 0 ? `Ended ${plural(-t.daysLeft, "day")} ago` : t.daysLeft === 0 ? "Ends today" : t.daysLeft <= warnWithinDays ? `Ends in ${plural(t.daysLeft, "day")}` : `Covered, ${plural(t.daysLeft, "day")} left`;
          return (
            <li key={t.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[tone])}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{t.name}</p><p className="text-xs font-semibold text-foreground">{word}</p></div>
              <p className="text-xs text-muted-foreground">Ends {t.endsOn}</p>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{live} of {terms.length} {terms.length === 1 ? "term" : "terms"} still running</p>
    </div>
  );
});
HearWarrantyRow.displayName = "HearWarrantyRow";

export { HearWarrantyRow };
