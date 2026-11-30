"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EngagementLetterRowProps extends Base {
  /** Client or letter name. */
  client: string;
  status: "draft" | "sent" | "signed";
  /** Date text for sent or signed. */
  date?: string;
  onOpen?: () => void;
}

/** Engagement letter row. Says Draft, Sent or Signed. */
export const EngagementLetterRow = React.forwardRef<HTMLDivElement, EngagementLetterRowProps>(({ client, status, date, onOpen, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? client}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Engagement letter{date ? ` · ${date}` : ""}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "signed" ? "bg-success/15" : status === "sent" ? "bg-primary/10" : "bg-muted")}>{status === "signed" ? "Signed" : status === "sent" ? "Sent" : "Draft"}</span>
      {onOpen && <button type="button" onClick={onOpen} aria-label={`Open engagement letter for ${client}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
    </div>
  );
});
EngagementLetterRow.displayName = "EngagementLetterRow";
