"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One outdoor activity and how good today's weather is for it. */
export interface ActivityScore {
  id: string;
  name: string;
  /** 0-10. */
  score: number;
  note: string;
}

/** Activity suitability score tile: hike, run, cycle scored against today's weather. */
export interface ActivitySuitabilityTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  title?: string;
  activities?: ActivityScore[];
  onSelect?: (id: string) => void;
}

const DEFAULT_ACTIVITIES: ActivityScore[] = [
  { id: "hike", name: "Hike", score: 8, note: "dry trails and a light breeze" },
  { id: "run", name: "Run", score: 6, note: "humid after 10 AM, go early" },
  { id: "cycle", name: "Cycle", score: 9, note: "calm and dry until 6 PM" },
];

function scoreTone(score: number): string {
  if (score >= 8) return "text-success";
  if (score >= 5) return "text-warning";
  return "text-destructive";
}

export const ActivitySuitabilityTile = React.forwardRef<HTMLDivElement, ActivitySuitabilityTileProps>(
  function ActivitySuitabilityTile(
    {
      className,
      title = "Good day to be outside",
      activities = DEFAULT_ACTIVITIES,
      onSelect,
      ...props
    },
    ref
  ) {
    const best = activities.reduce((a, b) => (b.score > a.score ? b : a), activities[0]);
    const [selectedId, setSelectedId] = React.useState(best.id);
    const selected = activities.find((a) => a.id === selectedId) ?? best;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{title}</p>
        <div className="mt-2 space-y-1.5">
          {activities.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={a.id === selectedId}
              onClick={() => {
                setSelectedId(a.id);
                onSelect?.(a.id);
              }}
              className="flex w-full items-center gap-2 rounded-md bg-transparent px-1 py-1 text-left hover:bg-muted/60"
            >
              <span className="w-10 text-xs font-medium text-foreground">{a.name}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(100, Math.max(0, a.score * 10))}%` }}
                />
              </span>
              <span className={cn("text-xs font-semibold tabular-nums", scoreTone(a.score))}>
                {a.score}/10
              </span>
              {a.id === best.id && (
                <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                  Best pick
                </span>
              )}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {selected.name}: {selected.score}/10 - {selected.note}.
        </p>
      </div>
    );
  }
);

export default ActivitySuitabilityTile;
