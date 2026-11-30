"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

/** Background check status for a coach or volunteer, with renewal. */
export interface SafeguardingCheckRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemind"> {
  volunteer?: string;
  role?: string;
  checkType?: string;
  expiresAt?: string;
  expiringSoon?: boolean;
  onRemind?: () => void;
}

export const SafeguardingCheckRow = React.forwardRef<HTMLDivElement, SafeguardingCheckRowProps>(
  function SafeguardingCheckRow(
    {
      className,
      volunteer = "Rohan's dad",
      role = "Assistant coach",
      checkType = "Enhanced DBS",
      expiresAt = "12 April 2027",
      expiringSoon = true,
      onRemind,
      ...props
    },
    ref
  ) {
    const [reminded, setReminded] = React.useState(false);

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
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <ShieldIcon className="h-4 w-4 text-primary" aria-hidden />
            Safeguarding check
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              expiringSoon ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
            )}
          >
            {expiringSoon ? "Expiring soon" : "Clear"}
          </span>
        </div>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Volunteer</dt>
            <dd className="text-foreground">
              {volunteer}, {role}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Check</dt>
            <dd className="text-foreground">{checkType}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Valid until</dt>
            <dd className="tabular-nums text-foreground">{expiresAt}</dd>
          </div>
        </dl>
        {expiringSoon && !reminded && (
          <button
            type="button"
            onClick={() => {
              setReminded(true);
              onRemind?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Send renewal reminder
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reminded
            ? "Reminder sent with the renewal link."
            : expiringSoon
              ? "Renewal takes about two weeks, so start it early."
              : "No action needed until closer to expiry."}
        </p>
      </div>
    );
  }
);

export default SafeguardingCheckRow;
