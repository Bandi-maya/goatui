"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ReputationBadge } from "./reputation-badge";

export interface UserMiniCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  handle: string;
  points: number;
  answers: number;
  /** Share of answers that were accepted, 0 to 1. */
  acceptRate?: number;
  memberSince?: string;
  following?: boolean;
  onFollowChange?: (following: boolean) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

/** A small card for a hover or focus popover on a username: initials tile, name, handle, reputation tier, answer stats and a Follow toggle. It renders in place and leaves positioning to the caller. */
const UserMiniCard = React.forwardRef<HTMLDivElement, UserMiniCardProps>(({ name, handle, points, answers, acceptRate, memberSince, following = false, onFollowChange, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={`${name}, profile summary`} className={cn("w-64 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md", className)} {...props}>
    <div className="flex items-center gap-3">
      <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold">{initials(name)}</span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name}</p><p className="truncate text-xs text-muted-foreground">@{handle}</p></div>
    </div>
    <div className="mt-2"><ReputationBadge points={points} /></div>
    <dl className="mt-2 grid grid-cols-2 gap-2 text-xs">
      <div><dt className="text-muted-foreground">Answers</dt><dd className="font-semibold tabular-nums">{answers}</dd></div>
      {acceptRate !== undefined && <div><dt className="text-muted-foreground">Accepted</dt><dd className="font-semibold tabular-nums">{Math.round(acceptRate * 100)}%</dd></div>}
    </dl>
    {memberSince && <p className="mt-1 text-xs text-muted-foreground">Member since {memberSince}</p>}
    {onFollowChange && <button type="button" aria-pressed={following} onClick={() => onFollowChange(!following)} className={cn("mt-3 min-h-10 w-full rounded-md border-2 text-sm font-semibold", following ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground", focus)}>{following ? "Following" : "Follow"}</button>}
  </div>
));
UserMiniCard.displayName = "UserMiniCard";

export { UserMiniCard };
