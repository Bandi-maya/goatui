"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The googly eyes. */
export interface PuppetryGooglyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const PuppetryGooglyRow = React.forwardRef<HTMLDivElement, PuppetryGooglyRowProps>(
  function PuppetryGooglyRow(
    {
      className,
      options = ["The big ones","The wobbly ones","The sleepy ones"],
      initialOption = "The big ones",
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
          <p className="text-sm font-medium text-foreground">The googly eyes</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the drawer
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The googly eyes live in the bench drawer; the desk picks which pair the repair gets.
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
            ? option + ": " + (({ "The big ones":"the comic ones; the clown needs them.","The wobbly ones":"the silly ones; they shake on their own.","The sleepy ones":"the half-shut ones; the owl wears them." } as Record<string, string>)[option] ?? "")
            : 'Pick the eyes; the glue pot opens.'}
        </p>
      </div>
    );
  }
);

export default PuppetryGooglyRow;
