"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ResolveCommentRowProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  author: string;
  text: string;
  time: string;
  resolved: boolean;
  onResolvedChange: (next: boolean) => void;
  /** Reply count shown as a tag. */
  replies?: number;
}

/** Comment with a Resolve or Reopen toggle. Resolved comments dim and strike through. */
export const ResolveCommentRow = React.forwardRef<HTMLDivElement, ResolveCommentRowProps>(({ author, text, time, resolved, onResolvedChange, replies, className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? `Comment by ${author}`} className={cn("box-border flex w-full items-start gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className={cn("grid min-w-0 flex-1 gap-0.5", resolved && "opacity-60")}><div className="flex items-center gap-2 text-xs"><span className="font-semibold text-foreground">{author}</span><span className="text-muted-foreground">{time}</span>{!!replies && <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">{replies} {replies === 1 ? "reply" : "replies"}</span>}</div><p className={cn("m-0 text-sm text-foreground", resolved && "line-through")}>{text}</p></div>
    <button type="button" aria-pressed={resolved} aria-label={resolved ? `Reopen comment by ${author}` : `Resolve comment by ${author}`} onClick={() => onResolvedChange(!resolved)} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"><span aria-hidden="true">{resolved ? "↺ Reopen" : "✓ Resolve"}</span></button>
  </div>
));
ResolveCommentRow.displayName = "ResolveCommentRow";
