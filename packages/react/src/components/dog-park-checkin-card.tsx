"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParkVisitor {
  id: string;
  name: string;
}

const DEFAULT_VISITORS: ParkVisitor[] = [
  { id: "v1", name: "Bruno" },
  { id: "v2", name: "Luna" },
  { id: "v3", name: "Rocky" },
  { id: "v4", name: "Ziggy" },
];

/** Check in at the dog park and see who is there now. */
export interface DogParkCheckinCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  parkName?: string;
  distance?: string;
  visitors?: ParkVisitor[];
  onToggle?: (checkedIn: boolean) => void;
}

export const DogParkCheckinCard = React.forwardRef<HTMLDivElement, DogParkCheckinCardProps>(
  function DogParkCheckinCard(
    {
      className,
      parkName = "KBR Park dog zone",
      distance = "1.2 km away",
      visitors = DEFAULT_VISITORS,
      onToggle,
      ...props
    },
    ref
  ) {
    const [checkedIn, setCheckedIn] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{parkName}</h4>
          <span className="shrink-0 text-xs text-muted-foreground">{distance}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="flex -space-x-1.5">
            {visitors.slice(0, 4).map((v) => (
              <span
                key={v.id}
                title={v.name}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-card bg-primary/10 text-[9px] font-semibold text-primary"
              >
                {v.name.charAt(0)}
              </span>
            ))}
          </span>
          <span className="text-xs text-muted-foreground">
            {checkedIn ? `${visitors.length + 1} dogs here now (incl. yours)` : `${visitors.length} dogs here now`}
          </span>
        </div>
        <button
          type="button"
          aria-pressed={checkedIn}
          onClick={() => {
            const next = !checkedIn;
            setCheckedIn(next);
            onToggle?.(next);
          }}
          className={cn(
            "mt-3 w-full rounded-md border px-3 py-2 text-sm font-medium",
            checkedIn
              ? "border-border bg-transparent text-foreground"
              : "border-primary bg-primary text-primary-foreground"
          )}
        >
          {checkedIn ? "Check out" : "Check in"}
        </button>
      </div>
    );
  }
);

export default DogParkCheckinCard;
