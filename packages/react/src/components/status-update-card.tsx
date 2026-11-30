"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export type StatusUpdateHealth = "on-track" | "at-risk" | "off-track";

export interface StatusUpdateCardProps extends React.HTMLAttributes<HTMLDivElement> {
  author?: string;
  project?: string;
  health?: StatusUpdateHealth;
  postedAt?: string;
  summary?: string;
}

const HEALTH: Record<StatusUpdateHealth, { label: string; cls: string }> = {
  "on-track": { label: "On track", cls: "bg-success/15 text-success" },
  "at-risk": { label: "At risk", cls: "bg-warning/15 text-warning" },
  "off-track": { label: "Off track", cls: "bg-destructive/15 text-destructive" },
};

/** Status update post card: author, project health, date and summary. */
export const StatusUpdateCard = React.forwardRef<HTMLDivElement, StatusUpdateCardProps>(function StatusUpdateCard(
  { className, author = "Bandi Maya", project = "Mobile app rewrite", health = "at-risk", postedAt = "Fri, 4:30 PM", summary = "Auth flow shipped behind flags. Payments migration is 3 days behind after the provider outage; mitigation in place.", ...props }, ref
) {
  const h = HEALTH[health];
  return (
    <article ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={author} size={28} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{author}</p>
          <p className="break-words text-xs text-muted-foreground">{project} · {postedAt}</p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", h.cls)}>{h.label}</span>
      </div>
      <p className="mt-3 break-words text-sm leading-relaxed text-foreground">{summary}</p>
    </article>
  );
});
