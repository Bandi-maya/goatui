"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which interfacing goes into the collar and cuff. */
export interface AtelierInterfacingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const AtelierInterfacingRow = React.forwardRef<HTMLDivElement, AtelierInterfacingRowProps>(
  function AtelierInterfacingRow(
    {
      className,
      options = ["Fusible","Sew-in","None"],
      initialOption = "Fusible",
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
          <p className="text-sm font-medium text-foreground">Interfacing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the structure
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Collars and cuffs need a skeleton; the choice is how it gets there.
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
            ? option + ": " + (option === "Fusible" ? "pressed on with the iron; crisp, quick, unforgiving of a hot plate." : 
              option === "Sew-in" ? "stitched by hand; softer roll, and the way the old suits were made." : 
              
              "an unstructured collar; the casual shirt on the rail wears one.")
            : "Pick a structure; the collar decides how the jacket hangs."}
        </p>
      </div>
    );
  }
);

export default AtelierInterfacingRow;
