"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const SOURCES = ["Hallway", "Next room", "Street"] as const;

/** Too loud to sleep: tell the desk where the noise is coming from. */
export interface NoiseComplaintRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  roomLabel?: string;
  onSubmit?: (source: string) => void;
}

export const NoiseComplaintRow = React.forwardRef<HTMLDivElement, NoiseComplaintRowProps>(
  function NoiseComplaintRow(
    { className, roomLabel = "Room 412", onSubmit, ...props },
    ref
  ) {
    const [source, setSource] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Too loud?</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {roomLabel}. Pick where it is coming from and the desk handles it quietly.
        </p>
        {!sent ? (
          <>
            <div className="mt-2 flex gap-2">
              {SOURCES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={s === source}
                  onClick={() => setSource(s)}
                  className={cn(
                    "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium",
                    s === source
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border bg-transparent text-muted-foreground"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={source === null}
              onClick={() => {
                if (!source) return;
                setSent(true);
                onSubmit?.(source);
              }}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-50"
            >
              Report noise
            </button>
          </>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Reported: {source?.toLowerCase()}. Security makes a round within 10 minutes.
          </p>
        )}
      </div>
    );
  }
);

export default NoiseComplaintRow;
