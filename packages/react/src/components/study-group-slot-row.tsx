"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface StudyGroupSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  subject?: string;
  plan?: string;
  when?: string;
  where?: string;
  members?: string[];
  spotsLeft?: number;
  onJoin?: () => void;
}

/** Study group slot row: a group session with members, open spots and join. */
export const StudyGroupSlotRow = React.forwardRef<HTMLDivElement, StudyGroupSlotRowProps>(function StudyGroupSlotRow(
  {
    className,
    subject = "Chemistry",
    plan = "Organic mechanisms drill",
    when = "Sun, 30 Nov, 4 PM",
    where = "Library room 3",
    members = ["Ananya Rao", "Dev Malhotra", "Isha Pillai"],
    spotsLeft = 2,
    onJoin,
    ...props
  },
  ref
) {
  const full = spotsLeft === 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex shrink-0 -space-x-1" aria-hidden="true">
        {members.slice(0, 3).map((m) => (
          <InitialsAvatar key={m} name={m} size={28} className="grid place-items-center rounded-full bg-muted font-semibold text-foreground ring-2 ring-background" />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{subject}: {plan}</p>
        <p className="break-words text-xs text-muted-foreground">{when} · {where}</p>
      </div>
      <button
        type="button"
        onClick={onJoin}
        disabled={full}
        className={cn(
          "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
          full ? "cursor-not-allowed bg-muted text-muted-foreground" : "bg-primary/10 text-primary hover:bg-primary/15",
          FOCUS_RING
        )}
      >
        {full ? "Full" : `Join · ${spotsLeft} left`}
      </button>
    </div>
  );
});
