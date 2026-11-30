"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

/** The centre creche: when it runs and who it takes. */
export interface CentreCrecheRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRegister"> {
  ages?: string;
  hours?: string;
  stayLimit?: string;
  onRegister?: () => void;
}

export const CentreCrecheRow = React.forwardRef<HTMLDivElement, CentreCrecheRowProps>(
  function CentreCrecheRow(
    {
      className,
      ages = "8 weeks to 5 years",
      hours = "weekday mornings, 9 AM - 12 PM",
      stayLimit = "up to two hours while you are in the centre",
      onRegister,
      ...props
    },
    ref
  ) {
    const [registered, setRegistered] = React.useState(false);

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
            <ClockIcon className="h-4 w-4 text-primary" aria-hidden />
            The creche
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              registered ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {registered ? "Registered" : "Free with membership"}
          </span>
        </div>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Ages</dt>
            <dd className="text-foreground">{ages}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Hours</dt>
            <dd className="tabular-nums text-foreground">{hours}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Stay</dt>
            <dd className="text-foreground">{stayLimit}</dd>
          </div>
        </dl>
        {!registered && (
          <button
            type="button"
            onClick={() => {
              setRegistered(true);
              onRegister?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Register your child
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {registered
            ? "Registered. Bring your confirmation and a named cup on your first visit."
            : "Register once, then drop in any morning without booking."}
        </p>
      </div>
    );
  }
);

export default CentreCrecheRow;
