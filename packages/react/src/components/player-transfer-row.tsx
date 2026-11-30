"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TransferMove {
  player: string;
  detail: string;
}

/** Ins and outs over the window. */
export interface PlayerTransferRowProps extends React.HTMLAttributes<HTMLDivElement> {
  ins?: TransferMove[];
  outs?: TransferMove[];
}

export const PlayerTransferRow = React.forwardRef<HTMLDivElement, PlayerTransferRowProps>(
  function PlayerTransferRow(
    {
      className,
      ins = [{ player: "Kofi", detail: "signed from Oldbury Athletic, plays anywhere across the back" }],
      outs = [{ player: "Wheats", detail: "work's taken him to Aberdeen, goes with everyone's thanks" }],
      ...props
    },
    ref
  ) {
    const [side, setSide] = React.useState<"in" | "out">("in");
    const list = side === "in" ? ins : outs;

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
          <p className="text-sm font-medium text-foreground">Ins and outs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {ins.length} in, {outs.length} out
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {(["in", "out"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={side === s}
              onClick={() => setSide(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                side === s ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s === "in" ? "Arrivals" : "Departures"}
            </button>
          ))}
        </div>
        <ul className="mt-2 space-y-1">
          {list.map((m) => (
            <li key={m.player} className="text-xs">
              <span className="font-medium text-foreground">{m.player}</span>
              <span className="text-muted-foreground"> - {m.detail}</span>
            </li>
          ))}
        </ul>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {side === "in"
            ? "Registration papers go to the league before his first match."
            : "The shirt number gets retired for the season as a mark of respect."}
        </p>
      </div>
    );
  }
);

export default PlayerTransferRow;
