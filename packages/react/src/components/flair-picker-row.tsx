"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Flair {
  id: string;
  label: string;
}

const DEFAULT_FLAIRS: Flair[] = [
  { id: "f1", label: "Local Expert" },
  { id: "f2", label: "Foodie" },
  { id: "f3", label: "New Here" },
];

/** Pick a community flair shown next to your username. */
export interface FlairPickerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  community?: string;
  flairs?: Flair[];
  defaultFlairId?: string;
  onChange?: (id: string) => void;
}

export const FlairPickerRow = React.forwardRef<HTMLDivElement, FlairPickerRowProps>(
  function FlairPickerRow(
    {
      className,
      community = "r/chennaifoodies",
      flairs = DEFAULT_FLAIRS,
      defaultFlairId = "f2",
      onChange,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultFlairId);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Your flair</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">Shown next to your name in {community}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Flair options">
          {flairs.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={selected === f.id}
              onClick={() => {
                setSelected(f.id);
                onChange?.(f.id);
              }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                selected === f.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-transparent text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-xs text-muted-foreground">
          Preview: <span className="font-medium text-foreground">you</span>{" "}
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
            {flairs.find((f) => f.id === selected)?.label}
          </span>
        </p>
      </div>
    );
  }
);

export default FlairPickerRow;
