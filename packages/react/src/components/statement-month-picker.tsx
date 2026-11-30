"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon } from "../lib/icons";

export interface StatementMonthPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  year?: number;
  month?: number;
  currentYear?: number;
  currentMonth?: number;
  onSelect?: (year: number, month: number) => void;
  onDownload?: (year: number, month: number) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const StatementMonthPicker = React.forwardRef<HTMLDivElement, StatementMonthPickerProps>(
  ({ year = 2026, month = 10, currentYear = 2026, currentMonth = 10, onSelect, onDownload, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [viewYear, setViewYear] = React.useState(year);
    const [selected, setSelected] = React.useState<{ year: number; month: number }>({ year, month });

    const pick = (m: number) => {
      setSelected({ year: viewYear, month: m });
      onSelect?.(viewYear, m);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous year"
            onClick={() => setViewYear((y) => y - 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <motion.span
            key={viewYear}
            initial={reduce ? false : { opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="text-sm font-bold tabular-nums"
          >
            {viewYear}
          </motion.span>
          <button
            type="button"
            aria-label="Next year"
            disabled={viewYear >= currentYear}
            onClick={() => setViewYear((y) => y + 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5" role="radiogroup" aria-label="Statement month">
          {MONTHS.map((label, m) => {
            const future = viewYear === currentYear && m > currentMonth;
            const isSelected = selected.year === viewYear && selected.month === m;
            return (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={future}
                onClick={() => pick(m)}
                className={cn(
                  "rounded-lg py-2 text-xs font-medium transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : future
                      ? "text-muted-foreground/40"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
        <Button size="sm" variant="outline" className="mt-3 w-full" onClick={() => onDownload?.(selected.year, selected.month)}>
          <DownloadIcon className="mr-1.5 h-3.5 w-3.5" />
          Download {MONTHS[selected.month]} {selected.year} statement
        </Button>
      </div>
    );
  }
);
StatementMonthPicker.displayName = "StatementMonthPicker";

export { StatementMonthPicker };
