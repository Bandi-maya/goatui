"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar, TickIcon } from "../lib/select-shared";

export interface PollSlotVoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Preformatted slot, e.g. "Tue 3 Jun, 10:00". */
  slot?: string;
  /** Voter names, shown as an avatar stack. */
  voters?: string[];
  voted?: boolean;
  defaultVoted?: boolean;
  onToggle?: (voted: boolean) => void;
}

/** Poll slot vote row: one time option with voter avatars and a vote toggle. */
export const PollSlotVoteRow = React.forwardRef<HTMLDivElement, PollSlotVoteRowProps>(function PollSlotVoteRow(
  { className, slot = "Tue 3 Jun, 10:00", voters = ["Priya Rao", "Tom Aldis"], voted, defaultVoted = false, onToggle, ...props }, ref
) {
  const isControlled = voted !== undefined;
  const [internal, setInternal] = React.useState(defaultVoted);
  const on = isControlled ? voted! : internal;
  const toggle = () => {
    if (!isControlled) setInternal(!on);
    onToggle?.(!on);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border px-3 py-2", on ? "border-primary bg-primary/5" : "border-border bg-card", className)} {...props}>
      <span className="min-w-0 flex-1 break-words text-sm font-medium tabular-nums text-foreground">{slot}</span>
      <span className="flex shrink-0" aria-label={`${voters.length} votes`}>
        {voters.slice(0, 4).map((v, i) => (
          <span key={v} className={cn(i > 0 && "-ml-1.5")} title={v}>
            <InitialsAvatar name={v} size={20} className="grid place-items-center rounded-full bg-muted font-semibold text-foreground ring-2 ring-background" />
          </span>
        ))}
        {voters.length > 4 && (
          <span className="-ml-1.5 grid size-5 place-items-center rounded-full bg-muted text-[9px] tabular-nums text-muted-foreground ring-2 ring-background">+{voters.length - 4}</span>
        )}
      </span>
      <button
        type="button"
        aria-pressed={on}
        onClick={toggle}
        className={cn(
          "flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium",
          on ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border text-foreground hover:bg-muted",
          FOCUS_RING
        )}
      >
        {on && <TickIcon size={10} />}
        {on ? "Voted" : "Vote"}
      </button>
    </div>
  );
});
