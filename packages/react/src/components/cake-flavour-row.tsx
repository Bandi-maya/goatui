"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pick the sponge and the filling. */
export interface CakeFlavourRowProps extends React.HTMLAttributes<HTMLDivElement> {
  sponges?: string[];
  fillings?: string[];
  /** Pre-picked sponge for demos; null starts unpicked. */
  initialSponge?: string | null;
  /** Pre-picked filling for demos; null starts unpicked. */
  initialFilling?: string | null;
  note?: string;
}

export const CakeFlavourRow = React.forwardRef<HTMLDivElement, CakeFlavourRowProps>(
  function CakeFlavourRow(
    {
      className,
      sponges = ["Vanilla", "Chocolate", "Lemon", "Red velvet"],
      fillings = ["Raspberry jam", "Salted caramel", "Chocolate ganache"],
      initialSponge = "Lemon",
      initialFilling = "Salted caramel",
      note = "every layer is filled and crumb-coated before the finish goes on",
      ...props
    },
    ref
  ) {
    const [sponge, setSponge] = React.useState<string | null>(initialSponge);
    const [filling, setFilling] = React.useState<string | null>(initialFilling);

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
          <p className="text-sm font-medium text-foreground">Flavour and filling</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            pick two
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">The fun bit: {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {sponges.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={sponge === s}
              onClick={() => setSponge(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                sponge === s ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {fillings.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filling === f}
              onClick={() => setFilling(f)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                filling === f ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sponge !== null && filling !== null
            ? sponge + " sponge, " + filling.toLowerCase() + " filling - a good argument for a second slice."
            : "Pick a sponge and a filling; the tasting box has them all."}
        </p>
      </div>
    );
  }
);

export default CakeFlavourRow;
