"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Are you on the electoral register, and by when. */
export interface ElectoralRegisterRowProps extends React.HTMLAttributes<HTMLDivElement> {
  address?: string;
  registered?: boolean;
  deadline?: string;
  electionDate?: string;
}

export const ElectoralRegisterRow = React.forwardRef<HTMLDivElement, ElectoralRegisterRowProps>(
  function ElectoralRegisterRow(
    {
      className,
      address = "14 Orchard Lane",
      registered = false,
      deadline = "16 April",
      electionDate = "7 May",
      ...props
    },
    ref
  ) {
    const [done, setDone] = React.useState(registered);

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
          <p className="text-sm font-medium text-foreground">Electoral register</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              done ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}
          >
            {done ? "Registered" : "Not registered"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{address}</p>
        <div className="mt-2 flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
          <span className="text-muted-foreground">Next election</span>
          <span className="tabular-nums text-foreground">{electionDate}</span>
        </div>
        {!done && (
          <button
            type="button"
            onClick={() => setDone(true)}
            className="mt-3 flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            <CheckIcon className="h-3.5 w-3.5" aria-hidden />
            Register by {deadline}
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? "Registered. Your poll card arrives about two weeks before election day."
            : `Register by ${deadline} to vote on ${electionDate}. It takes five minutes.`}
        </p>
      </div>
    );
  }
);

export default ElectoralRegisterRow;
