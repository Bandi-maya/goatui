"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export type RecurrenceRule = "none" | "daily" | "weekly" | "monthly" | "yearly" | "custom";

export interface RecurrenceRulePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: RecurrenceRule;
  defaultValue?: RecurrenceRule;
  onChange?: (rule: RecurrenceRule) => void;
}

const RULES: { value: RecurrenceRule; label: string }[] = [
  { value: "none", label: "Does not repeat" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
  { value: "custom", label: "Custom" },
];

/** Recurring rule picker chips. */
export const RecurrenceRulePicker = React.forwardRef<HTMLDivElement, RecurrenceRulePickerProps>(function RecurrenceRulePicker(
  { className, value, defaultValue = "none", onChange, ...props }, ref
) {
  const [current, setCurrent] = useControllable<RecurrenceRule | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  return (
    <div ref={ref} role="radiogroup" aria-label="Repeat" className={cn("flex w-full flex-wrap gap-1.5", className)} {...props}>
      {RULES.map((r) => {
        const active = current === r.value;
        return (
          <button
            key={r.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setCurrent(r.value)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
});
