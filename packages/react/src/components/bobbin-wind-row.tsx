"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Winding spare bobbins for the counter. */
export interface BobbinWindRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BobbinWindRow = React.forwardRef<HTMLDivElement, BobbinWindRowProps>(
  function BobbinWindRow(
    {
      className,
      options = ["Class 15","Class 66","L style"],
      initialOption = "Class 15",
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
          <p className="text-sm font-medium text-foreground">Winding the bobbin</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            spare bobbins
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          An even wind keeps the bottom thread honest; a spongy one skips.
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
            ? option + ": " + (({ "Class 15":"the everyday plastic bobbin; a full one sews the week out.","Class 66":"the older metal bobbin for the machines that come in on Saturdays.","L style":"for the embroidery machine; the small ones run out mid-design." } as Record<string, string>)[option] ?? "")
            : 'Pick a bobbin; the winder by the till is always warm.'}
        </p>
      </div>
    );
  }
);

export default BobbinWindRow;
