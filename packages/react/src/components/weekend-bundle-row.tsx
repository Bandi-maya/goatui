"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Three staff-picked books tied with string, ready for a weekend. */
export interface WeekendBundleRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onGrab"> {
  theme?: string;
  titles?: string[];
  onGrab?: () => void;
}

const DEFAULT_TITLES = ["The Salt Line", "Monsoon Gardens", "A Brief History of Ledgers"];

export const WeekendBundleRow = React.forwardRef<HTMLDivElement, WeekendBundleRowProps>(
  function WeekendBundleRow(
    { className, theme = "Quiet mysteries", titles = DEFAULT_TITLES, onGrab, ...props },
    ref
  ) {
    const [grabbed, setGrabbed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Weekend bundle: {theme}</p>
        <ul className="mt-1.5 space-y-1">
          {titles.map((title) => (
            <li key={title} className="text-xs text-muted-foreground">
              {title}
            </li>
          ))}
        </ul>
        {!grabbed ? (
          <button
            type="button"
            onClick={() => {
              setGrabbed(true);
              onGrab?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Grab the bundle
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            All {titles.length} checked out together. Back in three weeks.
          </p>
        )}
      </div>
    );
  }
);

export default WeekendBundleRow;
