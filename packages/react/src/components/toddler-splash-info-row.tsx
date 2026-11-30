"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Parent and toddler splash: what to expect. */
export interface ToddlerSplashInfoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  pool?: string;
  expect?: string[];
}

export const ToddlerSplashInfoRow = React.forwardRef<HTMLDivElement, ToddlerSplashInfoRowProps>(
  function ToddlerSplashInfoRow(
    {
      className,
      when = "Tuesdays and Thursdays, 10 - 11 AM",
      pool = "the warm small pool",
      expect = ["Toys and floats out", "Gentle songs at 10:30", "Max one grown-up per child"],
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Toddler splash</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">In {pool}, no booking needed.</p>
        <ul className="mt-2 space-y-1">
          {expect.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Saved to your visits" : "Save this session"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved ? "Saved. Arrive ten minutes early for a family cubicle." : "Water is kept bath-warm for small swimmers."}
        </p>
      </div>
    );
  }
);

export default ToddlerSplashInfoRow;
