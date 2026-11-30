"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Wheelchair and mobility help at the airport: request it before you fly. */
export interface SpecialAssistanceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRequest"> {
  meetingPointLabel?: string;
  onRequest?: () => void;
}

export const SpecialAssistanceRow = React.forwardRef<HTMLDivElement, SpecialAssistanceRowProps>(
  function SpecialAssistanceRow(
    {
      className,
      meetingPointLabel = "Departures door 3, 2 h before the flight",
      onRequest,
      ...props
    },
    ref
  ) {
    const [requested, setRequested] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Special assistance</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Wheelchair to the gate, help with boarding and the aisle chair. Free of
          charge.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Meet the team: {meetingPointLabel}.
        </p>
        {!requested ? (
          <button
            type="button"
            onClick={() => {
              setRequested(true);
              onRequest?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Request assistance
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Confirmed: the assistance desk expects you, {meetingPointLabel}.
          </p>
        )}
      </div>
    );
  }
);

export default SpecialAssistanceRow;
