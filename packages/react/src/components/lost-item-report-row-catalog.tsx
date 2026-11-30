"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Report something you left behind; the front desk opens a case. */
export interface LostItemReportRowPropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  onSubmit?: (item: string) => void;
}

export const LostItemReportRowCatalog = React.forwardRef<HTMLDivElement, LostItemReportRowPropsCatalog>(
  function LostItemReportRowCatalog({ className, onSubmit, ...props }, ref) {
    const [item, setItem] = React.useState("");
    const [caseId, setCaseId] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Lost something?</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Tell the front desk what it is and where you last had it.
        </p>
        {caseId === null ? (
          <form
            className="mt-2 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!item.trim()) return;
              setCaseId("LF-1042");
              onSubmit?.(item.trim());
            }}
          >
            <input
              aria-label="Lost item description"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="Black headphones, by the pool"
              className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
            >
              Report
            </button>
          </form>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Report filed: case {caseId}. Housekeeping checks the room and lost property today.
          </p>
        )}
      </div>
    );
  }
);

export default LostItemReportRowCatalog;
