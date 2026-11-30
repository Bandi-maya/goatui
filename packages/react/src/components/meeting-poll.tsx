"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface PollOption {
  id: string;
  /** Preformatted, e.g. "Tue 3 Jun, 10:00". */
  label: string;
  votes: number;
  voterNames?: string[];
}

export interface MeetingPollProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  title?: string;
  options?: PollOption[];
  /** Ids you have voted for. */
  votedIds?: string[];
  defaultVotedIds?: string[];
  onToggle?: (optionId: string, voted: boolean) => void;
  submitLabel?: string;
  onSubmit?: () => void;
}

/** Meeting time poll: toggle time options, see live vote counts and submit your picks. */
export const MeetingPoll = React.forwardRef<HTMLDivElement, MeetingPollProps>(function MeetingPoll(
  { className, title = "Find a time", options = [], votedIds, defaultVotedIds, onToggle, submitLabel = "Submit votes", onSubmit, ...props }, ref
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
    <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {options.map((o) => {
          const on = current.includes(o.id);
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o.id)}
                className={cn(
                  "relative flex w-full items-center gap-3 overflow-hidden rounded-lg border p-3 text-left transition-colors",
                  FOCUS_RING,
                  on ? "border-primary/60 bg-primary/5" : "border-border hover:bg-muted/60"
                )}
              >
                <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded border", on ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent")}>
                  <TickIcon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{o.label}</span>
                  <span aria-hidden className="mt-1 block h-1.5 w-full rounded-full bg-muted">
                    <span className={cn("block h-full rounded-full", on ? "bg-primary" : "bg-muted-foreground/30")} style={{ width: `${(o.votes / maxVotes) * 100}%` }} />
                  </span>
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{o.votes} {o.votes === 1 ? "vote" : "votes"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={onSubmit}
        disabled={current.length === 0}
        className={cn("mt-4 min-h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
      >
        {submitLabel} ({current.length})
      </button>
    </div>
  );
});
