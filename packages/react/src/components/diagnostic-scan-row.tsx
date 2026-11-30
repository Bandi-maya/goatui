"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The plug-in scan, read out in plain words. */
export interface DiagnosticScanRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  sampleCode?: string;
  sampleMeaning?: string;
  sampleFix?: string;
}

export const DiagnosticScanRow = React.forwardRef<HTMLDivElement, DiagnosticScanRowProps>(
  function DiagnosticScanRow(
    {
      className,
      price = "£35",
      sampleCode = "P0171",
      sampleMeaning = "the engine is running lean",
      sampleFix = "often a split hose, about £40 in parts",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Diagnostic scan</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A light on the dash? The scanner plugs in and the codes come back in plain words, not jargon.
        </p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide the sample" : "See a sample readout"}
        </button>
        {open && (
          <div className="mt-2 rounded-md bg-muted px-3 py-2">
            <p className="text-sm font-medium tabular-nums text-foreground">{sampleCode}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {sampleMeaning} - {sampleFix}.
            </p>
          </div>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Every readout comes with the fix and the rough cost, before you decide anything."
            : "The scan fee folds into the repair if you book it with us."}
        </p>
      </div>
    );
  }
);

export default DiagnosticScanRow;
