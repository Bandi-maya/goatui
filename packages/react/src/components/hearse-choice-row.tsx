"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearseOption {
  name: string;
  note: string;
  extra: string;
}

/** Choosing the hearse, with a plain note on each. */
export interface HearseChoiceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChoose"> {
  options?: HearseOption[];
  onChoose?: (name: string) => void;
}

const DEFAULT_OPTIONS: HearseOption[] = [
  { name: "Traditional hearse", note: "Black, glass-sided, as most families choose.", extra: "Included" },
  { name: "Estate car", note: "Quieter and less formal. Doubles as family transport.", extra: "Included" },
  { name: "Horse-drawn", note: "Two grey horses, at a walking pace.", extra: "+£640" },
];

export const HearseChoiceRow = React.forwardRef<HTMLDivElement, HearseChoiceRowProps>(
  function HearseChoiceRow({ className, options = DEFAULT_OPTIONS, onChoose, ...props }, ref) {
    const [chosen, setChosen] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">The hearse</p>
        <div className="mt-2 space-y-1.5">
          {options.map((option) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={chosen === option.name}
              onClick={() => {
                setChosen(option.name);
                onChoose?.(option.name);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                chosen === option.name ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span>
                <span className="block font-medium">{option.name}</span>
                <span className={chosen === option.name ? "text-primary-foreground/80" : "text-muted-foreground"}>
                  {option.note}
                </span>
              </span>
              <span className={cn("shrink-0 tabular-nums", chosen === option.name ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {option.extra}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {chosen ? `${chosen} noted for the day.` : "The same choice can be made later with your arranger."}
        </p>
      </div>
    );
  }
);

export default HearseChoiceRow;
