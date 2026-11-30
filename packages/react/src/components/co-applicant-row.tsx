"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/icons";

/** Add a co-applicant and see the eligibility lift their income brings. */
export interface CoApplicantRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd"> {
  suggestedName?: string;
  relationship?: string;
  boostLabel?: string;
  onAdd?: () => void;
}

export const CoApplicantRow = React.forwardRef<HTMLDivElement, CoApplicantRowProps>(
  function CoApplicantRow(
    {
      className,
      suggestedName = "Meera Rao",
      relationship = "Spouse",
      boostLabel = "Rs 18 lakh",
      onAdd,
      ...props
    },
    ref
  ) {
    const [added, setAdded] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
          {suggestedName.split(" ").map((w) => w[0]).join("")}
        </span>
        <div className="min-w-0 flex-1">
          {added ? (
            <p className="text-sm text-foreground" role="status">
              {suggestedName} added as co-applicant. Eligibility up by{" "}
              <span className="font-medium text-success tabular-nums">{boostLabel}</span>.
            </p>
          ) : (
            <>
              <p className="truncate text-sm font-medium text-foreground">Add {suggestedName} as co-applicant?</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {relationship}. Combined income could raise eligibility by{" "}
                <span className="tabular-nums">{boostLabel}</span>.
              </p>
            </>
          )}
        </div>
        {added ? null : (
          <button
            type="button"
            onClick={() => {
              setAdded(true);
              onAdd?.();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground"
          >
            <PlusIcon className="h-3 w-3" /> Add
          </button>
        )}
      </div>
    );
  }
);

export default CoApplicantRow;
