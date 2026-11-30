"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiscussionReplyRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  author: string;
  /** e.g. "Teaching assistant" badge line. */
  authorTag?: string;
  body: string;
  time: string;
  likes?: number;
  onLike?: () => void;
  liked?: boolean;
  onReply?: () => void;
}

/** Discussion reply row: initials avatar, body, like and reply actions. */
const DiscussionReplyRow = React.forwardRef<HTMLElement, DiscussionReplyRowProps>(
  ({ className, "aria-label": ariaLabel, author, authorTag, body, time, likes = 0, onLike, liked = false, onReply, ...props }, ref) => {
    const initials = author
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-start gap-3 px-4 py-4 sm:px-6">
          <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <p className="text-sm font-semibold text-foreground">{author}</p>
              {authorTag && <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{authorTag}</span>}
              <p className="text-xs tabular-nums text-muted-foreground">{time}</p>
            </div>
            <p className="mt-1 text-sm text-foreground">{body}</p>
            <div className="mt-2 flex gap-2">
              {onLike && (
                <button
                  type="button"
                  aria-pressed={liked}
                  onClick={onLike}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    liked ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M7 10v12H4a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h3zm0 0 4.2-7.4a2 2 0 0 1 3.8 1.2L14 9h5.6a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 18.2 22H7" />
                  </svg>
                  {likes > 0 ? likes : "Like"}
                </button>
              )}
              {onReply && (
                <button
                  type="button"
                  onClick={onReply}
                  className="inline-flex min-h-9 items-center rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Reply
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
DiscussionReplyRow.displayName = "DiscussionReplyRow";

export { DiscussionReplyRow };
