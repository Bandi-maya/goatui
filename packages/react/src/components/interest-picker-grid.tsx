"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Interest {
  id: string;
  label: string;
  glyph: string;
}

export interface InterestPickerGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  interests?: Interest[];
  minLabel?: string;
  onChange?: (selected: string[]) => void;
}

const DEFAULT_INTERESTS: Interest[] = [
  { id: "in-1", label: "Design", glyph: "✳" },
  { id: "in-2", label: "Engineering", glyph: "⌘" },
  { id: "in-3", label: "Startups", glyph: "▲" },
  { id: "in-4", label: "Photography", glyph: "◐" },
  { id: "in-5", label: "Music", glyph: "♫" },
  { id: "in-6", label: "Cricket", glyph: "●" },
];

const InterestPickerGrid = React.forwardRef<HTMLDivElement, InterestPickerGridProps>(
  (
    { className, interests = DEFAULT_INTERESTS, minLabel = "Pick at least 3 - the feed tunes itself.", onChange, ...props },
    ref
  ) => {
    const [selected, setSelected] = React.useState<string[]>([]);
    const toggle = (id: string) => {
      const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
      setSelected(next);
      onChange?.(next);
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
        <h3 className="font-serif text-lg text-foreground">What are you into?</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{minLabel}</p>
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {interests.map((i) => {
            const on = selected.includes(i.id);
            return (
              <button
                key={i.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(i.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-md border p-3 transition-colors",
                  on ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                )}
              >
                <span aria-hidden className={cn("text-lg", on ? "text-primary" : "text-muted-foreground")}>
                  {i.glyph}
                </span>
                <span className={cn("text-xs", on ? "font-medium text-foreground" : "text-muted-foreground")}>
                  {i.label}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-right text-[11px] tabular-nums text-muted-foreground">
          {selected.length} selected
        </p>
      </div>
    );
  }
);
InterestPickerGrid.displayName = "InterestPickerGrid";

export { InterestPickerGrid };
