"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The machine for the day's work. */
export interface InkwellMachineSetupRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const InkwellMachineSetupRow = React.forwardRef<HTMLDivElement, InkwellMachineSetupRowProps>(
  function InkwellMachineSetupRow(
    {
      className,
      options = ["Liner","Shader","Rotary pen"],
      initialOption = "Liner",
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
          <p className="text-sm font-medium text-foreground">Machine setup</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            tuned at seven
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Liner and shader are different tools; the pen does a bit of both.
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
            ? option + ": " + (option === "Liner" ? "set for crisp outlines; the flash on the wall all started here." : 
              option === "Shader" ? "a softer hit for filling and tone; slower over the same ground." :
              "quiet and light; the regulars ask for it by name.")
            : "Pick a machine; the clip cord is already checked."}
        </p>
      </div>
    );
  }
);

export default InkwellMachineSetupRow;
