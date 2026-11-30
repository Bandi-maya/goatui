"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvHistory } from "./privacy-shared";

export interface RetentionOption {
  id: string;
  label: string;
  hint?: string;
}

export interface RetentionPickerProps {
  options?: RetentionOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  className?: string;
}

const DEFAULT_OPTIONS: RetentionOption[] = [
  { id: "30d", label: "30 days", hint: "Recommended" },
  { id: "90d", label: "90 days" },
  { id: "1y", label: "1 year" },
  { id: "forever", label: "Keep until I delete", hint: "Not recommended" },
];

const RetentionPicker = React.forwardRef<HTMLDivElement, RetentionPickerProps>(
  (
    { options = DEFAULT_OPTIONS, value, defaultValue = "30d", onChange, label = "Activity log retention", className },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value ?? inner;
    const choose = (id: string) => {
      if (value === undefined) setInner(id);
      onChange?.(id);
    };

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground"><PvHistory /></span>
          <h3 className="text-sm font-semibold text-foreground">{label}</h3>
        </div>
        <div role="radiogroup" aria-label={label} className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => {
            const on = o.id === current;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={on}
                title={o.hint}
                onClick={() => choose(o.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-accent",
                )}
              >
                {o.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {options.find((o) => o.id === current)?.hint ?? "Older entries are deleted automatically."}
        </p>
      </div>
    );
  },
);
RetentionPicker.displayName = "RetentionPicker";
export { RetentionPicker };
