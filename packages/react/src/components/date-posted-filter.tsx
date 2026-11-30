"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DatePostedOption = "any" | "day" | "week" | "month" | "custom";

export interface DatePostedFilterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  value?: DatePostedOption;
  customLabel?: string;
  onChange?: (value: DatePostedOption) => void;
}

const OPTIONS: { value: DatePostedOption; label: string }[] = [
  { value: "any", label: "Any time" },
  { value: "day", label: "Past 24 hours" },
  { value: "week", label: "Past week" },
  { value: "month", label: "Past month" },
  { value: "custom", label: "Custom range" },
];

const DatePostedFilter = React.forwardRef<HTMLDivElement, DatePostedFilterProps>(
  (
    {
      className,
      label = "Date posted",
      value = "week",
      customLabel = "1 Nov - 29 Nov",
      onChange,
      ...props
    },
    ref
  ) => {
    const [current, setCurrent] = React.useState<DatePostedOption>(value);
    const pick = (v: DatePostedOption) => {
      setCurrent(v);
      onChange?.(v);
    };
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
        <h3 className="font-serif text-lg text-foreground">{label}</h3>
        <div role="radiogroup" aria-label={label} className="mt-2 space-y-1">
          {OPTIONS.map((o) => (
            <label
              key={o.value}
              className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm transition-colors hover:bg-muted"
            >
              <input
                type="radio"
                name="date-posted"
                checked={current === o.value}
                onChange={() => pick(o.value)}
                className="h-3.5 w-3.5 accent-current"
              />
              <span className={cn("flex-1", current === o.value ? "font-medium text-foreground" : "text-foreground")}>
                {o.label}
              </span>
              {o.value === "custom" && current === "custom" ? (
                <span className="text-[11px] tabular-nums text-muted-foreground">{customLabel}</span>
              ) : null}
            </label>
          ))}
        </div>
      </div>
    );
  }
);
DatePostedFilter.displayName = "DatePostedFilter";

export { DatePostedFilter };
