"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TeethingSymptomChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
}

const DEMO = ["Drooling", "Chewing hands", "Fussy", "Red cheeks", "Waking at night", "Low appetite"];

/** Teething symptom chips: multi-select toggle chips for today's symptoms. */
export const TeethingSymptomChips = React.forwardRef<HTMLDivElement, TeethingSymptomChipsProps>(function TeethingSymptomChips(
  { className, options = DEMO, selected, defaultSelected = ["Drooling"], onChange, ...props }, ref
) {
  const [internal, setInternal] = React.useState(defaultSelected);
  const current = selected ?? internal;
  const toggle = (opt: string) => {
    const next = current.includes(opt) ? current.filter((o) => o !== opt) : [...current, opt];
    if (selected === undefined) setInternal(next);
    onChange?.(next);
  };
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <p className="mb-1.5 break-words text-xs text-muted-foreground">Teething signs today</p>
      <div className="flex w-full flex-wrap gap-1.5" role="group" aria-label="Teething symptoms">
        {options.map((opt) => {
          const active = current.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(opt)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors duration-150 ease-out motion-reduce:transition-none",
                active ? "border-warning/50 bg-warning/10 font-medium text-warning" : "border-border bg-background text-foreground hover:bg-muted",
                FOCUS_RING
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
});
