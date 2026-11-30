"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SproutSeed {
  label: string;
  note: string;
}

/** Days to germination, per variety. */
export interface SproutGerminationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  seeds?: SproutSeed[];
  /** Pre-picked variety for demos; null starts unpicked. */
  initialSeed?: string | null;
}

export const SproutGerminationRow = React.forwardRef<HTMLDivElement, SproutGerminationRowProps>(
  function SproutGerminationRow(
    {
      className,
      seeds = [
        { label: "Tomatoes", note: "seven to fourteen days on the bench" },
        { label: "Lettuce", note: "five to ten days, no bottom heat needed" },
        { label: "Sweet peas", note: "ten to fourteen days, chit them first" },
      ],
      initialSeed = "Tomatoes",
      ...props
    },
    ref
  ) {
    const [seed, setSeed] = React.useState<string | null>(initialSeed);
    const current = seeds.find((s) => s.label === seed);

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
          <p className="text-sm font-medium text-foreground">Germination</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            from the packet
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          How long before the loops show; no poking the compost.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {seeds.map((s) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={seed === s.label}
              onClick={() => setSeed(s.label)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                seed === s.label ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.label + ": " + current.note + "." : "Pick a variety for its days."}
        </p>
      </div>
    );
  }
);

export default SproutGerminationRow;
