"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface GradeRow {
  subject: string;
  score: number;
}

export interface GradeSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: GradeRow[];
  title?: string;
  subtitle?: string;
}

const DEFAULT_ROWS: GradeRow[] = [
  { subject: "Maths", score: 91 },
  { subject: "History", score: 78 },
  { subject: "Physics", score: 84 },
  { subject: "Art", score: 95 },
  { subject: "French", score: 66 },
];

function letter(n: number) {
  return n >= 90 ? "A" : n >= 80 ? "B" : n >= 70 ? "C" : n >= 60 ? "D" : "F";
}

type SortKey = "subject" | "score";

const GradeSheet = React.forwardRef<HTMLDivElement, GradeSheetProps>(
  ({ className, rows = DEFAULT_ROWS, title = "Term 2", subtitle = "Grade sheet", ...props }, ref) => {
    const [key, setKey] = React.useState<SortKey>("subject");

    const sorted = [...rows].sort((a, b) => (key === "subject" ? a.subject.localeCompare(b.subject) : b.score - a.score));
    const avg = rows.length ? Math.round(rows.reduce((a, r) => a + r.score, 0) / rows.length) : 0;

    const head = (k: SortKey, label: string, align: string) => (
      <button
        type="button"
        onClick={() => setKey(k)}
        aria-pressed={key === k}
        className={clsx(
          "flex items-center gap-0.5 text-[10px] uppercase tracking-[0.14em] outline-none focus-visible:ring-2 focus-visible:ring-ring",
          align,
          key === k ? "text-foreground" : "text-muted-foreground"
        )}
      >
        {label}
        {key === k && <HugeiconsIcon icon={ArrowDown01Icon} size={11} />}
      </button>
    );

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">{avg}</span>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-border py-2">
          {head("subject", "Subject", "justify-start")}
          {head("score", "Score", "justify-end pr-7")}
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {sorted.map((r) => (
            <li key={r.subject} className="flex items-baseline gap-2 py-2.5">
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{r.subject}</span>
              <span className="w-7 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{r.score}</span>
              <span className={clsx("w-5 shrink-0 text-right font-serif text-base", r.score >= 90 ? "text-primary" : "text-foreground")}>
                {letter(r.score)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
GradeSheet.displayName = "GradeSheet";

export { GradeSheet };
export default GradeSheet;
