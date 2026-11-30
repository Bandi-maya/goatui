"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, FlagIcon } from "../lib/icons";

/** The lifeguard's flag on the beach right now, and what it means for a swim. */
export interface BeachFlagStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAck"> {
  flag?: "green" | "yellow" | "red";
  beachName?: string;
  waterTempC?: number;
  onAck?: () => void;
}

const FLAG_COPY: Record<"green" | "yellow" | "red", { label: string; advice: string; tone: string }> = {
  green: {
    label: "Green flag",
    advice: "Calm water, swim between the flags.",
    tone: "bg-success/10 text-success",
  },
  yellow: {
    label: "Yellow flag",
    advice: "Watch the current, stay near shore.",
    tone: "bg-warning/10 text-warning",
  },
  red: {
    label: "Red flag",
    advice: "Strong rip current, stay out of the water.",
    tone: "bg-destructive/10 text-destructive",
  },
};

export const BeachFlagStatusRow = React.forwardRef<HTMLDivElement, BeachFlagStatusRowProps>(
  function BeachFlagStatusRow(
    {
      className,
      flag = "yellow",
      beachName = "Sample Beach",
      waterTempC = 26,
      onAck,
      ...props
    },
    ref
  ) {
    const [acked, setAcked] = React.useState(false);
    const copy = FLAG_COPY[flag];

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
          <p className="text-sm font-medium text-foreground">{beachName}</p>
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium", copy.tone)}>
            <FlagIcon className="h-3 w-3" /> {copy.label}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {copy.advice} Water {waterTempC} C.
        </p>
        {!acked ? (
          <button
            type="button"
            onClick={() => {
              setAcked(true);
              onAck?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            <CheckIcon className="h-3 w-3" /> Got it
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            Noted: {copy.label.toLowerCase()} at {beachName}.
          </p>
        )}
      </div>
    );
  }
);

export default BeachFlagStatusRow;
