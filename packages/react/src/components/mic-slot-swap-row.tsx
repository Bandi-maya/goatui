"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SwapAct {
  act: string;
  slot: string;
}

/** Swap your slot with another act. */
export interface MicSlotSwapRowProps extends React.HTMLAttributes<HTMLDivElement> {
  yourSlot?: string;
  acts?: SwapAct[];
  note?: string;
}

export const MicSlotSwapRow = React.forwardRef<HTMLDivElement, MicSlotSwapRowProps>(
  function MicSlotSwapRow(
    {
      className,
      yourSlot = "fourth on, about eight",
      acts = [
        { act: "The Paper Cranes", slot: "second on, half seven" },
        { act: "Nadia", slot: "sixth on, half eight" },
        { act: "Gus and Jo", slot: "the closing spot, ten" },
      ],
      note = "swaps are fine if both acts tell the host by half six",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(null);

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
          <p className="text-sm font-medium text-foreground">Swap your slot</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            you're {yourSlot}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Need an earlier train home? {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {acts.map((a, i) => (
            <button
              key={a.act}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {a.act}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Pick an act to see their slot, then ask them at the break."
            : acts[picked].act + " are " + acts[picked].slot + ". Ask nicely; most say yes."}
        </p>
      </div>
    );
  }
);

export default MicSlotSwapRow;
