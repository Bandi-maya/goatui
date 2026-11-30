"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const DAMAGE_TYPES = ["Torn page", "Water damage", "Loose spine"] as const;

/** Found damage in a library book? Report it so nobody gets blamed. */
export interface DamagedBookReportRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReport"> {
  bookTitle?: string;
  onReport?: (damage: string) => void;
}

export const DamagedBookReportRow = React.forwardRef<HTMLDivElement, DamagedBookReportRowProps>(
  function DamagedBookReportRow(
    { className, bookTitle = "The Salt Line", onReport, ...props },
    ref
  ) {
    const [damage, setDamage] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Damage in this copy?</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {bookTitle}. Report it and the mending shelf takes it from there.
        </p>
        {!sent ? (
          <>
            <div className="mt-2 flex gap-2">
              {DAMAGE_TYPES.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={d === damage}
                  onClick={() => setDamage(d)}
                  className={cn(
                    "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium",
                    d === damage
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border bg-transparent text-muted-foreground"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={damage === null}
              onClick={() => {
                if (!damage) return;
                setSent(true);
                onReport?.(damage);
              }}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-50"
            >
              Report damage
            </button>
          </>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Noted: {damage?.toLowerCase()}. No fine for honest reports.
          </p>
        )}
      </div>
    );
  }
);

export default DamagedBookReportRow;
