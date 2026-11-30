"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ProxyScope = "meeting" | "motion";

export interface ProxyVoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  absentDirector?: string;
  proxyHolder?: string;
  scope?: ProxyScope;
  motionNote?: string;
}

/** Proxy vote row: a director who cannot attend, who holds their proxy and for how much of the meeting. */
export const ProxyVoteRow = React.forwardRef<HTMLDivElement, ProxyVoteRowProps>(function ProxyVoteRow(
  { className, absentDirector = "Lakshmi Narayan", proxyHolder = "Farhan Ali", scope = "motion", motionNote = "Budget motion only", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{absentDirector} <span className="font-normal text-muted-foreground">votes through</span> {proxyHolder}</p>
        {scope === "motion" && <p className="break-words text-xs text-muted-foreground">{motionNote}</p>}
      </div>
      <span className="shrink-0 rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">{scope === "meeting" ? "Whole meeting" : "One motion"}</span>
    </div>
  );
});
