"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The stitch that sews the sections together. */
export interface BindKettleStitchRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BindKettleStitchRow = React.forwardRef<HTMLDivElement, BindKettleStitchRowProps>(
  function BindKettleStitchRow(
    {
      className,
      options = ["Kettle","French link","Two sheets on"],
      initialOption = "Kettle",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">The sewing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            section by section
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Each section meets the next at the kettle stitch, the little chain at either end.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (option === "Kettle" ? "the classic chain; strong, tidy and quick in the hand." : 
              option === "French link" ? "a linked herringbone down the spine; pretty on an exposed binding." :
              "thin sections sewn two at a time; the atlas on the bench needs it.")
            : "Pick a stitch; the sewing frame is already laced."}
        </p>
      </div>
    );
  }
);

export default BindKettleStitchRow;
