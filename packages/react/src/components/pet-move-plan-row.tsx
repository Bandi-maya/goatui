"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface PetMoveStep {
  label: string;
  done: boolean;
}

/** Relocation plan for a pet: records, crate and travel day. */
export interface PetMovePlanRowProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  travelLabel?: string;
  steps?: PetMoveStep[];
}

export const PetMovePlanRow = React.forwardRef<HTMLDivElement, PetMovePlanRowProps>(
  function PetMovePlanRow(
    {
      className,
      petName = "Bruno (beagle)",
      travelLabel = "Travels with you by road, 1 Jan",
      steps = [
        { label: "Vet records copied", done: true },
        { label: "IATA crate sized", done: true },
        { label: "Anti-nausea dose plan", done: false },
      ],
      ...props
    },
    ref
  ) {
    const doneCount = steps.filter((s) => s.done).length;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate font-serif text-lg text-foreground">Moving {petName}</p>
          <p className="shrink-0 text-xs text-muted-foreground tabular-nums">{doneCount}/{steps.length} ready</p>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{travelLabel}</p>
        <ul className="mt-3 space-y-1.5">
          {steps.map((s) => (
            <li key={s.label} className="flex items-center gap-2 text-sm">
              <span
                className={cn(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                  s.done ? "bg-success/10 text-success" : "border border-border text-transparent"
                )}
              >
                <CheckIcon className="h-2.5 w-2.5" />
              </span>
              <span className={s.done ? "text-muted-foreground line-through" : "text-foreground"}>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default PetMovePlanRow;
