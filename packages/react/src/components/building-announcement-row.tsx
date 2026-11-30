"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BuildingAnnouncementRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  heading?: string;
  body?: string;
  postedAt?: string;
  important?: boolean;
}

/** Building announcement row: a notice from management with posted time and an important flag. */
export const BuildingAnnouncementRow = React.forwardRef<HTMLDivElement, BuildingAnnouncementRowProps>(function BuildingAnnouncementRow(
  { className, heading = "Fire alarm test on Thursday", body = "The alarms will sound for about ten minutes from 11 AM. No action is needed.", postedAt = "Posted 2 h ago by building management", important = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{heading}</p>
        {important ? <span className="shrink-0 rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">Important</span> : null}
      </div>
      <p className="break-words text-sm text-foreground">{body}</p>
      <p className="break-words text-xs text-muted-foreground">{postedAt}</p>
    </div>
  );
});
