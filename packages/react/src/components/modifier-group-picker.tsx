"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ModifierOption {
  id: string;
  label: string;
  priceDelta?: number;
}

const DEFAULT_OPTIONS: ModifierOption[] = [
  { id: "extra-cheese", label: "Extra cheese", priceDelta: 60 },
  { id: "butter-naan", label: "Butter naan", priceDelta: 45 },
  { id: "raita", label: "Raita", priceDelta: 35 },
  { id: "salad", label: "Green salad" },
];

const fmtDelta = (n: number) => `+ Rs ${n.toLocaleString("en-IN")}`;

/** Modifier group with a required pick-up-to-N rule and a live counter. */
export interface ModifierGroupPickerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  groupLabel?: string;
  required?: boolean;
  maxSelect?: number;
  options?: ModifierOption[];
  defaultSelected?: string[];
  onChange?: (selectedIds: string[]) => void;
}

export const ModifierGroupPicker = React.forwardRef<HTMLDivElement, ModifierGroupPickerProps>(
  function ModifierGroupPicker(
    {
      className,
      groupLabel = "Make it a meal",
      required = true,
      maxSelect = 2,
      options = DEFAULT_OPTIONS,
      defaultSelected = [],
      onChange,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState<string[]>(defaultSelected);
    const full = selected.length >= maxSelect;

    const toggle = (id: string) => {
      setSelected((prev) => {
        const next = prev.includes(id)
          ? prev.filter((x) => x !== id)
          : prev.length >= maxSelect
            ? prev
            : [...prev, id];
        onChange?.(next);
        return next;
      });
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">{groupLabel}</h4>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums",
              required ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
            )}
          >
            {required ? "Required" : "Optional"} · {selected.length}/{maxSelect}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {options.map((o) => {
            const checked = selected.includes(o.id);
            const disabled = !checked && full;
            return (
              <label
                key={o.id}
                className={cn(
                  "flex items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors",
                  checked
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-foreground",
                  disabled && "cursor-not-allowed opacity-50",
                  !disabled && "cursor-pointer"
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => toggle(o.id)}
                    className="h-3.5 w-3.5 accent-primary"
                  />
                  {o.label}
                </span>
                {o.priceDelta ? (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {fmtDelta(o.priceDelta)}
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">Free</span>
                )}
              </label>
            );
          })}
        </div>
        {required && selected.length === 0 && (
          <p className="mt-2 text-[11px] text-warning">Pick at least one to add this item.</p>
        )}
      </div>
    );
  }
);

export default ModifierGroupPicker;
