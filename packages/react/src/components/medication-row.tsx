"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface MedicationRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  /** Dose line, e.g. "500 mg · 1 tablet". */
  dose?: string;
  /** Scheduled time, e.g. "8:00 AM". */
  time: string;
  taken?: boolean;
  defaultTaken?: boolean;
  onTakenChange?: (taken: boolean) => void;
}

/** Medication schedule row: dose, time and a taken toggle for the daily checklist. */
const MedicationRow = React.forwardRef<HTMLElement, MedicationRowProps>(
  ({ className, "aria-label": ariaLabel, name, dose, time, taken, defaultTaken = false, onTakenChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultTaken);
    const done = taken ?? inner;
    const flip = () => {
      if (taken === undefined) setInner(!done);
      onTakenChange?.(!done);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            role="switch"
            aria-checked={done}
            aria-label={`Mark ${name} as taken`}
            onClick={flip}
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              done ? "border-success bg-success text-success-foreground" : "border-border text-transparent hover:border-muted-foreground/50"
            )}
          >
            <IconCheck size={16} />
          </button>
          <div className="min-w-0 flex-1">
            <p className={cn("truncate text-sm font-medium text-foreground", done && "text-muted-foreground line-through")}>{name}</p>
            {dose && <p className="truncate text-xs text-muted-foreground">{dose}</p>}
          </div>
          <p className="shrink-0 text-sm tabular-nums text-muted-foreground">{time}</p>
          {done && <span className="shrink-0 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Taken</span>}
        </div>
      </section>
    );
  }
);
MedicationRow.displayName = "MedicationRow";

export { MedicationRow };
