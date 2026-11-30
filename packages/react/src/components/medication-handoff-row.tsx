"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Hand the inhaler to the school nurse, with the dosage note attached. */
export interface MedicationHandoffRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onHandoff"> {
  medName?: string;
  dosageLabel?: string;
  nurseName?: string;
  onHandoff?: () => void;
}

export const MedicationHandoffRow = React.forwardRef<HTMLDivElement, MedicationHandoffRowProps>(
  function MedicationHandoffRow(
    {
      className,
      medName = "Sample inhaler",
      dosageLabel = "one puff before PE, as needed",
      nurseName = "Sample Nurse",
      onHandoff,
      ...props
    },
    ref
  ) {
    const [handed, setHanded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{medName}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              handed ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {handed ? "With the nurse" : "At home"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Dosage: {dosageLabel}.</p>
        <button
          type="button"
          onClick={() => {
            setHanded(true);
            onHandoff?.();
          }}
          disabled={handed}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {handed ? "Handoff logged" : "Hand to the nurse"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {handed
            ? `${nurseName} signed for it; the note is on file.`
            : "The nurse signs for it and keeps the dosage note."}
        </p>
      </div>
    );
  }
);

export default MedicationHandoffRow;
