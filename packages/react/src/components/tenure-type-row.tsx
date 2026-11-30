"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TenureOption {
  tenure: string;
  plain: string;
}

/** Freehold, leasehold or share of freehold, in plain words. */
export interface TenureTypeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  listed?: string;
  options?: TenureOption[];
}

const DEFAULT_OPTIONS: TenureOption[] = [
  { tenure: "Freehold", plain: "You own the house and the ground it stands on outright." },
  { tenure: "Leasehold", plain: "You own the home for the years left on the lease; the freeholder owns the ground." },
  { tenure: "Share of freehold", plain: "A leasehold flat where the neighbours jointly own the freehold too." },
];

export const TenureTypeRow = React.forwardRef<HTMLDivElement, TenureTypeRowProps>(
  function TenureTypeRow(
    {
      className,
      listed = "Share of freehold, 941 years remaining",
      options = DEFAULT_OPTIONS,
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Tenure</p>
        <p className="mt-1 rounded-md bg-muted px-3 py-2 text-xs font-medium text-foreground">
          This home: {listed}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {options.map((option) => (
            <button
              key={option.tenure}
              type="button"
              aria-pressed={picked === option.tenure}
              onClick={() => setPicked(option.tenure)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === option.tenure ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {option.tenure}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? options.find((option) => option.tenure === picked)?.plain
            : "New to the terms? Tap one for the plain-English version."}
        </p>
      </div>
    );
  }
);

export default TenureTypeRow;
