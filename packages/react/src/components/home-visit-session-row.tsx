"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The trainer comes to you: radius and how it works. */
export interface HomeVisitSessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: string;
  bringsKit?: string;
  when?: string;
}

export const HomeVisitSessionRow = React.forwardRef<HTMLDivElement, HomeVisitSessionRowProps>(
  function HomeVisitSessionRow(
    {
      className,
      radius = "within four miles of the studio",
      bringsKit = "bands, dumbbells and a folding mat",
      when = "weekday daytimes and Saturday mornings",
      ...props
    },
    ref
  ) {
    const [checked, setChecked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Home visits</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A trainer can come to you {radius}. They bring {bringsKit}.
        </p>
        <button
          type="button"
          onClick={() => setChecked(true)}
          disabled={checked}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none"
        >
          Check my postcode
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked
            ? "You are in the radius. The desk will confirm a first visit day."
            : "A clear bit of floor about two mats wide is all you need."}
        </p>
      </div>
    );
  }
);

export default HomeVisitSessionRow;
