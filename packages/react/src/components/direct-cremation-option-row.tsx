"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The unattended cremation option, plainly explained. */
export interface DirectCremationOptionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChoose"> {
  fee?: number;
  included?: string[];
  ashesReadyIn?: string;
  onChoose?: () => void;
}

export const DirectCremationOptionRow = React.forwardRef<HTMLDivElement, DirectCremationOptionRowProps>(
  function DirectCremationOptionRow(
    {
      className,
      fee = 1295,
      included = ["Collection and care", "A simple coffin", "The cremation itself", "Ashes returned by hand"],
      ashesReadyIn = "about ten days",
      onChoose,
      ...props
    },
    ref
  ) {
    const [chosen, setChosen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Direct cremation</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            £{fee.toLocaleString()}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          No service at the crematorium. Many families hold their own gathering afterwards.
        </p>
        <ul className="mt-2 space-y-1">
          {included.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        {!chosen && (
          <button
            type="button"
            onClick={() => {
              setChosen(true);
              onChoose?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Choose this option
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {chosen
            ? `Chosen. Your arranger will confirm the paperwork, and the ashes are usually ready in ${ashesReadyIn}.`
            : `Ashes are usually ready in ${ashesReadyIn}.`}
        </p>
      </div>
    );
  }
);

export default DirectCremationOptionRow;
