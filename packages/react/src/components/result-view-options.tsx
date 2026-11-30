"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ResultDensity = "comfortable" | "compact";

export interface ResultViewOptionsValue {
  density: ResultDensity;
  showPreviews: boolean;
}

export interface ResultViewOptionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: ResultViewOptionsValue;
  onChange?: (value: ResultViewOptionsValue) => void;
}

const DEFAULT_VALUE: ResultViewOptionsValue = { density: "comfortable", showPreviews: true };

const ResultViewOptions = React.forwardRef<HTMLDivElement, ResultViewOptionsProps>(
  ({ className, value = DEFAULT_VALUE, onChange, ...props }, ref) => {
    const [current, setCurrent] = React.useState(value);
    const update = (patch: Partial<ResultViewOptionsValue>) => {
      const next = { ...current, ...patch };
      setCurrent(next);
      onChange?.(next);
    };
    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-border bg-card px-3 py-2",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
          className
        )}
        {...props}
      >
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">View</span>
        <span role="radiogroup" aria-label="Result density" className="flex items-center gap-1">
          {(["comfortable", "compact"] as const).map((d) => (
            <button
              key={d}
              type="button"
              role="radio"
              aria-checked={current.density === d}
              onClick={() => update({ density: d })}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs capitalize transition-colors",
                current.density === d
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {d}
            </button>
          ))}
        </span>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-foreground">
          <input
            type="checkbox"
            checked={current.showPreviews}
            onChange={(e) => update({ showPreviews: e.target.checked })}
            className="h-3.5 w-3.5 accent-current"
          />
          Show previews
        </label>
      </div>
    );
  }
);
ResultViewOptions.displayName = "ResultViewOptions";

export { ResultViewOptions };
