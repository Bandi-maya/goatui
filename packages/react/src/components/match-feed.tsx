"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FeedEvent { id: string; time: string; actor: string; action: string; target?: string; /** Highlight as involving the player. */ mine?: boolean }
export interface MatchFeedProps extends React.HTMLAttributes<HTMLOListElement> {
  events: readonly FeedEvent[];
  /** Show only the newest n. */
  limit?: number;
}

/** A live event log, newest first, such as kills and objectives. Your own events are boxed and the list is a polite live region. */
const MatchFeed = React.forwardRef<HTMLOListElement, MatchFeedProps>(({ events, limit = 6, className, ...props }, ref) => (
  <ol ref={ref} aria-live="polite" aria-label="Match feed" className={cn("space-y-1", className)} {...props}>
    {events.slice(-limit).reverse().map((e) => (
      <li key={e.id} className={cn("flex items-center gap-2 rounded-md bg-card px-2.5 py-1.5 text-sm text-foreground", e.mine ? "border-2 border-foreground" : "border border-border")}>
        <span className="text-xs tabular-nums text-muted-foreground">{e.time}</span>
        <span><span className="font-medium">{e.actor}</span> <span className="text-muted-foreground">{e.action}</span>{e.target && <> <span className="font-medium">{e.target}</span></>}</span>
      </li>))}
  </ol>
));
MatchFeed.displayName = "MatchFeed";

export { MatchFeed };
