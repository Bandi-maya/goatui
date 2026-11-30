"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What is on the kitchen table at the open house. */
export interface OpenHouseRefreshmentsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  spread?: string[];
  note?: string;
}

const DEFAULT_SPREAD = ["Fresh filter coffee", "Elderflower cordial", "Lemon drizzle squares"];

export const OpenHouseRefreshmentsRow = React.forwardRef<HTMLDivElement, OpenHouseRefreshmentsRowProps>(
  function OpenHouseRefreshmentsRow(
    {
      className,
      spread = DEFAULT_SPREAD,
      note = "Help yourself; the recipe cards by the plate are free to take.",
      ...props
    },
    ref
  ) {
    const [counted, setCounted] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">On the kitchen table</p>
        <ul className="mt-2 space-y-1">
          {spread.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={counted}
          onClick={() => setCounted((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            counted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {counted ? "You are counted for cake" : "Save me a slice"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {counted ? "Counted. The lemon drizzle goes quickly." : "Baked by the sellers the night before."}
        </p>
      </div>
    );
  }
);

export default OpenHouseRefreshmentsRow;
