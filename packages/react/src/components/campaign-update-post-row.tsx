"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampaignUpdatePostRowProps extends Base {
  title: string;
  /** Short excerpt. */
  excerpt: string;
  /** Date text. */
  date?: string;
  /** Author text. */
  author?: string;
}

/** Campaign update post row with title, excerpt and date. */
export const CampaignUpdatePostRow = React.forwardRef<HTMLDivElement, CampaignUpdatePostRowProps>(({ title, excerpt, date, author, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
      <p className="m-0 mt-0.5 break-words text-sm text-foreground">{excerpt}</p>
      {(date || author) && <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{[author, date].filter(Boolean).join(" · ")}</p>}
    </div>
  );
});
CampaignUpdatePostRow.displayName = "CampaignUpdatePostRow";
