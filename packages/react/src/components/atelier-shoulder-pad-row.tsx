"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which shoulder pads go into the jacket. */
export interface AtelierShoulderPadRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const AtelierShoulderPadRow = React.forwardRef<HTMLDivElement, AtelierShoulderPadRowProps>(
  function AtelierShoulderPadRow(
    {
      className,
      options = ["Slim","Classic","None"],
      initialOption = "Classic",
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
          <p className="text-sm font-medium text-foreground">Shoulder pads</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the line
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The shoulder is the hanger the whole jacket hangs from.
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
            ? option + ": " + (option === "Slim" ? "a whisper of structure; the summer blazer takes these." : 
              option === "Classic" ? "the standard roll; the overcoat and the suit both wear it." : 
              
              "a soft Neapolitan shoulder; all cloth, no architecture.")
            : "Pick a pad; the mirror decides faster than the tape."}
        </p>
      </div>
    );
  }
);

export default AtelierShoulderPadRow;
