"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** How busy the mosquitoes will be this evening, and why. */
export interface MosquitoActivityRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemind"> {
  level?: "low" | "moderate" | "high";
  note?: string;
  onRemind?: (on: boolean) => void;
}

const LEVEL_COPY: Record<"low" | "moderate" | "high", { label: string; tone: string }> = {
  low: { label: "Low", tone: "bg-success/10 text-success" },
  moderate: { label: "Moderate", tone: "bg-warning/10 text-warning" },
  high: { label: "High", tone: "bg-destructive/10 text-destructive" },
};

export const MosquitoActivityRow = React.forwardRef<HTMLDivElement, MosquitoActivityRowProps>(
  function MosquitoActivityRow(
    {
      className,
      level = "high",
      note = "calm air and 27 C at dusk, after yesterday's rain",
      onRemind,
      ...props
    },
    ref
  ) {
    const [remind, setRemind] = React.useState(false);
    const copy = LEVEL_COPY[level];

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
          <p className="text-sm font-medium text-foreground">Mosquitoes this evening</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", copy.tone)}>
            {copy.label}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Why: {note}.</p>
        <button
          type="button"
          aria-pressed={remind}
          onClick={() => {
            setRemind(!remind);
            onRemind?.(!remind);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            remind
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {remind ? "Reminder on" : "Repellent reminder at 7 PM"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remind ? "A ping lands before you sit outside." : "No reminder set."}
        </p>
      </div>
    );
  }
);

export default MosquitoActivityRow;
