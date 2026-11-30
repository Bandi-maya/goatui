"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

export interface WakeShow {
  id: string;
  name: string;
  cadence: string;
}

const DEFAULT_SHOWS: WakeShow[] = [
  { id: "s1", name: "Morning Brew Daily", cadence: "Daily, 20 min" },
  { id: "s2", name: "News in Slow Tamil", cadence: "Daily, 15 min" },
  { id: "s3", name: "Builder's Diary", cadence: "Mon/Thu, 45 min" },
];

/** Pick a show to wake up to; alarm time with the chosen show. */
export interface WakeUpShowCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  wakeTime?: string;
  shows?: WakeShow[];
  defaultShowId?: string;
  onChange?: (showId: string) => void;
}

export const WakeUpShowCard = React.forwardRef<HTMLDivElement, WakeUpShowCardProps>(
  function WakeUpShowCard(
    {
      className,
      wakeTime = "6:45 AM",
      shows = DEFAULT_SHOWS,
      defaultShowId = "s1",
      onChange,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultShowId);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
            aria-hidden="true"
          >
            <BellIcon className="h-4 w-4" />
          </span>
          <div>
            <h4 className="font-serif text-lg text-foreground">Wake up to a show</h4>
            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">Alarm at {wakeTime}</p>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {shows.map((s) => (
            <label
              key={s.id}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors",
                selected === s.id
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-transparent text-foreground"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="wake-show"
                  checked={selected === s.id}
                  onChange={() => {
                    setSelected(s.id);
                    onChange?.(s.id);
                  }}
                  className="h-3.5 w-3.5 accent-primary"
                />
                {s.name}
              </span>
              <span className="text-xs text-muted-foreground">{s.cadence}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }
);

export default WakeUpShowCard;
