"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Acts can sell their tapes at the back table, no cut taken. */
export interface MicMerchTableRowProps extends React.HTMLAttributes<HTMLDivElement> {
  table?: string;
  cut?: string;
  note?: string;
}

export const MicMerchTableRow = React.forwardRef<HTMLDivElement, MicMerchTableRowProps>(
  function MicMerchTableRow(
    {
      className,
      table = "the little table by the door",
      cut = "the venue takes nothing",
      note = "bring change and a pen for signing, and label everything yourself",
      ...props
    },
    ref
  ) {
    const [bringing, setBringing] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Merch table</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {cut}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Got tapes, CDs or badges? {table} is yours, {cut}. Just {note}.
        </p>
        <button
          type="button"
          aria-pressed={bringing}
          onClick={() => setBringing((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            bringing ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {bringing ? "Table space held" : "I'll bring my tapes"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bringing
            ? "Lovely. Claim your corner when you arrive; it is first come, first served."
            : "The host plugs the table from the stage at the interval."}
        </p>
      </div>
    );
  }
);

export default MicMerchTableRow;
