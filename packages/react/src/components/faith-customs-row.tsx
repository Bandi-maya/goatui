"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Faith and cultural customs the arranger should honour. */
export interface FaithCustomsRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave"> {
  customs?: string[];
  onSave?: (selected: string[]) => void;
}

const DEFAULT_CUSTOMS = [
  "Witness the charging of the cremator",
  "A faith leader present",
  "Same-day service where possible",
  "Washing and dressing by family",
  "No embalming",
];

export const FaithCustomsRow = React.forwardRef<HTMLDivElement, FaithCustomsRowProps>(
  function FaithCustomsRow({ className, customs = DEFAULT_CUSTOMS, onSave, ...props }, ref) {
    const [selected, setSelected] = React.useState<string[]>([]);
    const [saved, setSaved] = React.useState(false);
    const toggle = (custom: string) => {
      setSaved(false);
      setSelected((list) =>
        list.includes(custom) ? list.filter((item) => item !== custom) : [...list, custom]
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Faith and customs</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {selected.length} noted
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Tick anything we should honour. We will ask about details at the arrangement meeting.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {customs.map((custom) => {
            const on = selected.includes(custom);
            return (
              <button
                key={custom}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(custom)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  on ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
                )}
              >
                {custom}
              </button>
            );
          })}
        </div>
        {selected.length > 0 && !saved && (
          <button
            type="button"
            onClick={() => {
              setSaved(true);
              onSave?.(selected);
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Note these for the arranger
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? "Noted. Your arranger will make sure each of these is honoured."
            : "Every family is different; tell us what matters to yours."}
        </p>
      </div>
    );
  }
);

export default FaithCustomsRow;
