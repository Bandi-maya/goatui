"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Building the extension. */
export interface LacquerExtensionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LacquerExtensionRow = React.forwardRef<HTMLDivElement, LacquerExtensionRowProps>(
  function LacquerExtensionRow(
    {
      className,
      options = ["Full tip","Sculpted","Overlay"],
      initialOption = "Sculpted",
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
          <p className="text-sm font-medium text-foreground">Extensions</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            built on
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Length the nail did not grow itself, built to match the hand.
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
            ? option + ": " + (({ "Full tip":"a pre-shaped tip glued and blended; the quick route.","Sculpted":"built on a form; no seam, no join, all one piece.","Overlay":"strength over the natural nail; no added length." } as Record<string, string>)[option] ?? "")
            : 'Pick a build; the forms are in the drawer.'}
        </p>
      </div>
    );
  }
);

export default LacquerExtensionRow;
