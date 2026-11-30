"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon } from "../lib/icons";

/** Secret santa draw: your assigned person stays masked until you choose to look. */
export interface SecretSantaRevealCardProps extends React.HTMLAttributes<HTMLDivElement> {
  eventName?: string;
  drawnName?: string;
  budgetLabel?: string;
}

export const SecretSantaRevealCard = React.forwardRef<HTMLDivElement, SecretSantaRevealCardProps>(
  function SecretSantaRevealCard(
    {
      className,
      eventName = "Office Secret Santa 2026",
      drawnName = "Karthik Menon",
      budgetLabel = "Budget Rs 1,000",
      ...props
    },
    ref
  ) {
    const [revealed, setRevealed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{eventName}</p>
        <p className="mt-1 font-serif text-lg text-foreground">You are gifting to</p>
        <div className="mx-auto mt-3 flex h-14 w-full max-w-xs items-center justify-center rounded-md border border-dashed border-border bg-primary/5">
          {revealed ? (
            <p className="font-serif text-xl text-foreground">{drawnName}</p>
          ) : (
            <p className="select-none font-serif text-xl tracking-widest text-muted-foreground" aria-hidden="true">
              {"\u2022".repeat(Math.max(6, drawnName.length - 2))}
            </p>
          )}
        </div>
        <p className="mt-2 text-xs text-muted-foreground tabular-nums">{budgetLabel}</p>
        <button
          type="button"
          aria-pressed={revealed}
          onClick={() => setRevealed(!revealed)}
          className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          {revealed ? (
            <>
              <EyeOffIcon className="h-3.5 w-3.5" /> Hide again
            </>
          ) : (
            <>
              <EyeIcon className="h-3.5 w-3.5" /> Reveal my person
            </>
          )}
        </button>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          {revealed ? "Shh. Nobody else can see your draw." : "Only you can reveal this, and only once per device."}
        </p>
      </div>
    );
  }
);

export default SecretSantaRevealCard;
