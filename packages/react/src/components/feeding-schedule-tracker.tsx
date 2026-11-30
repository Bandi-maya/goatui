"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface FeedingSlot {
  id: string;
  label: string;
  time: string;
  portion: string;
}

const DEFAULT_SLOTS: FeedingSlot[] = [
  { id: "morning", label: "Morning", time: "7:30", portion: "1 scoop kibble" },
  { id: "evening", label: "Evening", time: "18:30", portion: "1 scoop kibble + topper" },
];

/** Feeding schedule with fed-today checks per slot. */
export interface FeedingScheduleTrackerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  petName?: string;
  slots?: FeedingSlot[];
  defaultFed?: string[];
  onChange?: (fedIds: string[]) => void;
}

export const FeedingScheduleTracker = React.forwardRef<HTMLDivElement, FeedingScheduleTrackerProps>(
  function FeedingScheduleTracker(
    { className, petName = "Bruno", slots = DEFAULT_SLOTS, defaultFed = ["morning"], onChange, ...props },
    ref
  ) {
    const [fed, setFed] = React.useState<string[]>(defaultFed);
    const allFed = fed.length === slots.length;

    const toggle = (id: string) => {
      setFed((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        onChange?.(next);
        return next;
      });
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Feeding {petName}</h4>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums",
              allFed ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
            )}
          >
            {allFed ? "All fed today" : `${fed.length}/${slots.length} fed`}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {slots.map((s) => {
            const done = fed.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={done}
                onClick={() => toggle(s.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors",
                  done ? "border-success/40 bg-success/10" : "border-border bg-transparent"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                    done ? "border-success bg-success text-success-foreground" : "border-border"
                  )}
                >
                  {done && <CheckIcon className="h-3 w-3" aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-sm", done ? "text-muted-foreground line-through" : "text-foreground")}>
                    {s.label} · {s.time}
                  </span>
                  <span className="block text-xs text-muted-foreground">{s.portion}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

export default FeedingScheduleTracker;
