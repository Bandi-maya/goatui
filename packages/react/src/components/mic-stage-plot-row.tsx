"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StageMark {
  spot: string;
  what: string;
}

/** The little stage: where everything and everyone goes. */
export interface MicStagePlotRowProps extends React.HTMLAttributes<HTMLDivElement> {
  marks?: StageMark[];
  note?: string;
}

export const MicStagePlotRow = React.forwardRef<HTMLDivElement, MicStagePlotRowProps>(
  function MicStagePlotRow(
    {
      className,
      marks = [
        { spot: "Centre", what: "you, one mic, one stool" },
        { spot: "Stage left", what: "the drum kit, already miked" },
        { spot: "Stage right", what: "the house amp and a spare stand" },
      ],
      note = "it's three paces wide, so trios cosy up",
      ...props
    },
    ref
  ) {
    const [act, setAct] = React.useState<string | null>(null);
    const acts = ["Solo", "Duo", "Full band"];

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
          <p className="text-sm font-medium text-foreground">Stage plot</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            three paces wide
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {marks.map((m) => (
            <li key={m.spot} className="flex items-baseline gap-2 text-sm">
              <span className="w-20 shrink-0 font-medium text-foreground">{m.spot}</span>
              <span className="text-muted-foreground">{m.what}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {acts.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={act === a}
              onClick={() => setAct(a)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                act === a ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {a}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {act === null
            ? "Pick your setup and we'll say where you'll be. " + note + "."
            : act === "Solo"
              ? "Centre stool, one mic. Nothing to shift."
              : act === "Duo"
                ? "Centre and right. The stool moves, the kit stays put."
                : "Kit left, amp right, singer centre. It fits, just."}
        </p>
      </div>
    );
  }
);

export default MicStagePlotRow;
