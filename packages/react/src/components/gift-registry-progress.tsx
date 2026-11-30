"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface RegistryMilestone {
  id: string;
  label: string;
  contributor: string;
  bought: boolean;
}

export interface GiftRegistryProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  eventDate?: string;
  milestones?: RegistryMilestone[];
  onViewRegistry?: () => void;
}

const DEFAULT_MILESTONES: RegistryMilestone[] = [
  { id: "gr-1", label: "Espresso maker", contributor: "Asha", bought: true },
  { id: "gr-2", label: "Linen set", contributor: "Dev", bought: true },
  { id: "gr-3", label: "Cookbook bundle", contributor: "", bought: false },
  { id: "gr-4", label: "Planter trio", contributor: "", bought: false },
  { id: "gr-5", label: "Serving board", contributor: "", bought: false },
];

const GiftRegistryProgress = React.forwardRef<HTMLDivElement, GiftRegistryProgressProps>(
  (
    {
      className,
      title = "Meera's housewarming",
      eventDate = "14 Dec",
      milestones = DEFAULT_MILESTONES,
      onViewRegistry,
      ...props
    },
    ref
  ) => {
    const bought = milestones.filter((m) => m.bought).length;
    const pct = Math.round((bought / Math.max(1, milestones.length)) * 100);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg text-foreground">{title}</h3>
            <p className="text-[11px] text-muted-foreground">Event on {eventDate}</p>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-primary">
            {bought}/{milestones.length} gifts
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={milestones.length}
          aria-valuenow={bought}
          aria-label="Registry progress"
          className="mt-3 h-1.5 w-full overflow-hidden rounded bg-border"
        >
          <span className="block h-full rounded bg-primary" style={{ width: `${pct}%` }} />
        </div>
        <ul className="mt-3 space-y-1.5">
          {milestones.map((m) => (
            <li key={m.id} className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                  m.bought ? "bg-success/10 text-success" : "border border-dashed border-border"
                )}
                aria-hidden
              >
                {m.bought ? <CheckIcon className="h-2.5 w-2.5" /> : null}
              </span>
              <span className={cn("min-w-0 flex-1 truncate", m.bought ? "text-muted-foreground line-through" : "text-foreground")}>
                {m.label}
              </span>
              {m.bought && m.contributor ? (
                <span className="shrink-0 text-[10px] text-muted-foreground">from {m.contributor}</span>
              ) : null}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onViewRegistry}
          className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          View registry
        </button>
      </div>
    );
  }
);
GiftRegistryProgress.displayName = "GiftRegistryProgress";

export { GiftRegistryProgress };
