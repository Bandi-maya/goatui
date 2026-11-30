"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ModerationAction = "approve" | "hide" | "report";

export interface CommentModerationRowProps extends Omit<LoaderBaseProps, "children"> {
  author: string;
  comment: string;
  /** Post the comment is on. */
  post: string;
  time: string;
  /** Spam score as 0 to 1. At 0.7 or more a Likely spam tag shows. */
  spamScore?: number;
  status?: "pending" | "approved" | "hidden";
  onAction?: (action: ModerationAction) => void;
}

/** Comment under review with approve, hide and report actions. Actions show only while pending. */
export const CommentModerationRow = React.forwardRef<HTMLDivElement, CommentModerationRowProps>(({ author, comment, post, time, spamScore = 0, status = "pending", onAction, className, label, ...props }, ref) => {
  const btn = "h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `Comment by ${author}`} className={cn("box-border grid w-full gap-1.5 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2 text-xs"><span className="font-semibold text-foreground">{author}</span><span className="text-muted-foreground">on {post}, {time}</span>{spamScore >= 0.7 && <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[11px] font-semibold text-destructive">Likely spam</span>}{status !== "pending" && <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold capitalize text-muted-foreground">{status}</span>}</div>
      <p className="m-0 text-sm text-foreground">{comment}</p>
      {status === "pending" && onAction && (
        <div className="flex gap-2"><button type="button" className={btn} onClick={() => onAction("approve")}>Approve</button><button type="button" className={btn} onClick={() => onAction("hide")}>Hide</button><button type="button" className={cn(btn, "text-destructive")} onClick={() => onAction("report")}>Report</button></div>
      )}
    </div>
  );
});
CommentModerationRow.displayName = "CommentModerationRow";
