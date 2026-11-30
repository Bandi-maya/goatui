"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ClubDiscussionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  club?: string;
  topic?: string;
  book?: string;
  replies?: number;
  lastActive?: string;
  unread?: boolean;
}

/** Book club discussion row: topic, book, replies and unread marker. */
export const ClubDiscussionRow = React.forwardRef<HTMLDivElement, ClubDiscussionRowProps>(function ClubDiscussionRow(
  { className, club = "SF Readers", topic = "Does the framing story work?", book = "The Name of the Wind", replies = 34, lastActive = "12m ago", unread = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span aria-hidden className={cn("size-2 shrink-0 rounded-full", unread ? "bg-primary" : "bg-transparent")} />
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", unread ? "font-semibold text-foreground" : "font-medium text-foreground")}>{topic}</p>
        <p className="break-words text-xs text-muted-foreground">{club} &middot; {book}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-xs tabular-nums text-foreground">{replies} replies</p>
        <p className="text-[10px] text-muted-foreground">{lastActive}</p>
      </div>
    </div>
  );
});
