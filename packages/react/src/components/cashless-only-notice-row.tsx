"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Reader down or festival rules: flip the card-only notice on. */
export interface CashlessOnlyNoticeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  reasonLabel?: string;
  onChange?: (active: boolean) => void;
}

export const CashlessOnlyNoticeRow = React.forwardRef<HTMLDivElement, CashlessOnlyNoticeRowProps>(
  function CashlessOnlyNoticeRow(
    {
      className,
      reasonLabel = "no change in the drawer",
      onChange,
      ...props
    },
    ref
  ) {
    const [active, setActive] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          active ? "border-warning/50" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Cards only today</p>
          <button
            type="button"
            role="switch"
            aria-checked={active}
            aria-label="Cards only notice"
            onClick={() => {
              setActive(!active);
              onChange?.(!active);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              active ? "bg-warning" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                active && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-1 text-xs text-muted-foreground">
          {active
            ? `Showing on the menu board: cards only, ${reasonLabel}.`
            : "Off. Cash and cards both welcome."}
        </p>
      </div>
    );
  }
);

export default CashlessOnlyNoticeRow;
