"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface ExamDay {
  subject: string;
  date: string;
  days: number;
}

export interface ExamDaysProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  exams?: ExamDay[];
  title?: string;
  subtitle?: string;
  onChange?: (sort: "soonest" | "name") => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_EXAMS: ExamDay[] = [
  { subject: "Physics", date: "Mon 8 Jun", days: 12 },
  { subject: "Biology", date: "Thu 11 Jun", days: 15 },
  { subject: "Algebra", date: "Mon 15 Jun", days: 19 },
  { subject: "History", date: "Fri 19 Jun", days: 23 },
];

const ExamDays = React.forwardRef<HTMLDivElement, ExamDaysProps>(
  ({ className, exams = DEFAULT_EXAMS, title = "Exams", subtitle = "Days left", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sort, setSort] = React.useState<"soonest" | "name">("soonest");
    const rows = React.useMemo(
      () => [...exams].sort((a, b) => (sort === "soonest" ? a.days - b.days : a.subject.localeCompare(b.subject))),
      [exams, sort]
    );

    return (
      <div
        ref={ref}
        className={cn(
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
          <button
            type="button"
            aria-label={`Sorted by ${sort}, tap to change`}
            onClick={() => {
              const next = sort === "soonest" ? "name" : "soonest";
              setSort(next);
              onChange?.(next);
            }}
            className="h-7 w-16 shrink-0 rounded-md border border-foreground bg-foreground text-[10px] uppercase tracking-[0.12em] text-background outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring"
          >
            {sort === "soonest" ? "By date" : "By name"}
          </button>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {rows.map((e) => (
            <motion.li
              key={e.subject}
              layout={!reduceMotion}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="flex items-center gap-3 py-2.5"
            >
              <span className="w-8 shrink-0 text-right font-serif text-2xl leading-none tabular-nums text-foreground">{e.days}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-serif text-base text-foreground">{e.subject}</span>
                <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{e.date}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    );
  }
);
ExamDays.displayName = "ExamDays";

export { ExamDays };
export default ExamDays;
