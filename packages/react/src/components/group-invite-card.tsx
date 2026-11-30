"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Community invite: name, member count, blurb, join action. */
export interface GroupInviteCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onJoin"> {
  community?: string;
  members?: number;
  blurb?: string;
  invitedBy?: string;
  onJoin?: () => void;
  onDecline?: () => void;
}

export const GroupInviteCard = React.forwardRef<HTMLDivElement, GroupInviteCardProps>(
  function GroupInviteCard(
    {
      className,
      community = "r/chennaifoodies",
      members = 48200,
      blurb = "Where Chennai eats first. Reviews, hidden gems, weekend plans.",
      invitedBy = "karthik_m",
      onJoin,
      onDecline,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "joined" | "declined">("idle");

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
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-success/30 text-sm font-bold text-foreground">
            {community.replace(/^r\//, "")[0].toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{community}</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              {members.toLocaleString("en-IN")} members
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{blurb}</p>
        {state === "idle" ? (
          <>
            <p className="mt-2 text-[11px] text-muted-foreground">Invited by {invitedBy}</p>
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setState("joined");
                  onJoin?.();
                }}
                className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
              >
                Join community
              </button>
              <button
                type="button"
                onClick={() => {
                  setState("declined");
                  onDecline?.();
                }}
                className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
              >
                Not now
              </button>
            </div>
          </>
        ) : (
          <p role="status" className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-success">
            <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {state === "joined" ? "Joined. See you in the threads." : "Invite dismissed."}
          </p>
        )}
      </div>
    );
  }
);

export default GroupInviteCard;
