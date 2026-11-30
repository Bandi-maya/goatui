"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearTest {
  id: string;
  /** Test date as written, for example 12 Mar 2024. */
  date: string;
  /** Where it was done. */
  place?: string;
}

export interface HearTestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Date of the latest hearing test as written. */
  testedOn: string;
  /** Date of the next test as written. */
  nextOn: string;
  /** Whole days until the next test, from the parent. Negative means overdue. */
  daysToNext: number;
  /** Earlier tests, newest first. */
  history?: HearTest[];
  /** Days before the next test when the state turns to a warning. Defaults to 30. */
  warnWithinDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hearing test date row. The latest test date, the next test date, earlier tests as dots on a line, and a state in words (Next test in 80 days, Next test in 12 days, Due today, Overdue by 5 days) with a frame from the plain, warning and destructive tokens. The parent supplies the days. */
const HearTestRow = React.forwardRef<HTMLDivElement, HearTestRowProps>(({ testedOn, nextOn, daysToNext, history = [], warnWithinDays = 30, className, ...props }, ref) => {
  const tone = daysToNext < 0 ? "destructive" : daysToNext <= warnWithinDays ? "warning" : "plain";
  const word = daysToNext < 0 ? `Overdue by ${plural(-daysToNext, "day")}` : daysToNext === 0 ? "Due today" : `Next test in ${plural(daysToNext, "day")}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Last test</p><p className="text-sm text-foreground">{testedOn}</p></div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Next test</p><p className="text-sm text-foreground">{nextOn}</p></div>
      {history.length > 0 && (
        <ol aria-label="Earlier tests" className="mt-2 flex flex-col gap-1 border-l-2 border-border pl-3">
          {history.map((h) => (<li key={h.id} className="relative text-xs text-muted-foreground"><span aria-hidden className="absolute -left-[1.1rem] top-1 block h-2 w-2 rounded-full border-2 border-foreground bg-card" />{h.date}{h.place ? `, ${h.place}` : ""}</li>))}
        </ol>
      )}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
HearTestRow.displayName = "HearTestRow";

export { HearTestRow };
