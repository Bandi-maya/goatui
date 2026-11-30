"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface PollGridOption {
  id: string;
  /** Short day, e.g. "Tue 3". */
  day: string;
  /** Time, e.g. "10:00". */
  time: string;
  votes: number;
}

export interface PollOptionGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  options?: PollGridOption[];
  /** Ids you have voted for. */
  votedIds?: string[];
  defaultVotedIds?: string[];
  onToggle?: (optionId: string, voted: boolean) => void;
  /** Total voters, for the fraction label. */
  voterCount?: number;
}

const DEMO: PollGridOption[] = [
  { id: "a", day: "Tue 3", time: "10:00", votes: 4 },
  { id: "b", day: "Tue 3", time: "14:00", votes: 2 },
  { id: "c", day: "Wed 4", time: "09:30", votes: 5 },
  { id: "d", day: "Thu 5", time: "16:00", votes: 1 },
];

/** Meeting poll options as a grid of tiles with vote bars. */
export const PollOptionGrid = React.forwardRef<HTMLDivElement, PollOptionGridProps>(function PollOptionGrid(
  { className, options = DEMO, votedIds, defaultVotedIds, onToggle, voterCount = 6, ...props }, ref
) {
  const isControlled = votedIds !== undefined;
  const [internal, setInternal] = React.useState<string[]>(defaultVotedIds ?? []);
  const current = isControlled ? votedIds! : internal;
  const maxVotes = Math.max(1, ...options.map((o) => o.votes));
  const toggle = (id: string) => {
    const on = !current.includes(id);
    if (!isControlled) setInternal(on ? [...current, id] : current.filter((x) => x !== id));
    onToggle?.(id, on);
  };
  return (
    <div ref={ref} role="group" aria-label="Meeting time options" className={cn("grid w-full max-w-lg grid-cols-2 gap-2 sm:grid-cols-4", className)} {...props}>
      {options.map((o) => {
        const voted = current.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={voted}
            onClick={() => toggle(o.id)}
            className={cn(
              "rounded-lg border p-3 text-left transition-colors duration-150 ease-out motion-reduce:transition-none",
              voted ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/50",
              FOCUS_RING
            )}
          >
            <span className="flex items-center justify-between gap-1">
              <span className="text-xs text-muted-foreground">{o.day}</span>
              {voted && <TickIcon size={10} className="text-primary" />}
            </span>
            <span className="mt-0.5 block text-sm font-semibold tabular-nums text-foreground">{o.time}</span>
            <span className="mt-2 block h-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none"
                style={{ width: `${Math.round((o.votes / maxVotes) * 100)}%` }}
              />
            </span>
            <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground">
              {o.votes}/{voterCount} votes
            </span>
          </button>
        );
      })}
    </div>
  );
});
