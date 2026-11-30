"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { CalendarIcon, RefreshIcon } from "../lib/icons";

export interface RecurringTransferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  payee?: string;
  amountLabel?: string;
  frequencyLabel?: string;
  nextRunLabel?: string;
  active?: boolean;
  onToggle?: (active: boolean) => void;
  onEdit?: () => void;
}

const RecurringTransferRow = React.forwardRef<HTMLDivElement, RecurringTransferRowProps>(
  ({ payee = "Asha Verma", amountLabel = "₹5,000", frequencyLabel = "Monthly on the 5th", nextRunLabel = "Next: 5 Dec", active = true, onToggle, onEdit, className, ...props }, ref) => {
    const [isActive, setIsActive] = React.useState(active);

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
          <RefreshIcon className="h-4.5 w-4.5" />
        </span>
        <button type="button" onClick={onEdit} className="min-w-0 flex-1 text-left" aria-label={`Edit recurring transfer to ${payee}`}>
          <span className="block truncate text-sm font-semibold">
            {amountLabel} to {payee}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="rounded-full bg-muted px-1.5 py-0.5">{frequencyLabel}</span>
            {isActive && (
              <span className="flex items-center gap-0.5 text-success">
                <CalendarIcon className="h-3 w-3" />
                {nextRunLabel}
              </span>
            )}
            {!isActive && <span>Paused</span>}
          </span>
        </button>
        <Switch
          checked={isActive}
          onCheckedChange={(next) => {
            setIsActive(next);
            onToggle?.(next);
          }}
          aria-label="Recurring transfer active"
        />
      </div>
    );
  }
);
RecurringTransferRow.displayName = "RecurringTransferRow";

export { RecurringTransferRow };
