"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HeartIcon } from "../lib/icons";

export interface ReactionSummary {
  emoji: string;
  count: number;
}

const DEFAULT_REACTIONS: ReactionSummary[] = [
  { emoji: "\u2764\uFE0F", count: 214 },
  { emoji: "\uD83D\uDE02", count: 38 },
  { emoji: "\uD83D\uDD25", count: 12 },
];

/** Post card: author, text, reaction summary row, like/comment/share actions. */
export interface PostReactionCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onLike"> {
  author?: string;
  handle?: string;
  timeLabel?: string;
  text?: string;
  reactions?: ReactionSummary[];
  commentCount?: number;
  onLike?: () => void;
}

export const PostReactionCard = React.forwardRef<HTMLDivElement, PostReactionCardProps>(
  function PostReactionCard(
    {
      className,
      author = "Divya Nair",
      handle = "@divya_writes",
      timeLabel = "2h",
      text = "Moved my whole reading list to the library app. The shelf view alone was worth it.",
      reactions = DEFAULT_REACTIONS,
      commentCount = 46,
      onLike,
      ...props
    },
    ref
  ) {
    const [liked, setLiked] = React.useState(false);
    const total = reactions.reduce((a, r) => a + r.count, 0) + (liked ? 1 : 0);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {author.split(" ").map((p) => p[0]).join("")}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{author}</p>
            <p className="text-xs text-muted-foreground">{handle} · {timeLabel}</p>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-foreground">{text}</p>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-2.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true">{reactions.map((r) => r.emoji).join(" ")}</span>
            <span className="tabular-nums">{total.toLocaleString("en-IN")}</span>
          </span>
          <span className="tabular-nums">{commentCount} comments</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          <button
            type="button"
            aria-pressed={liked}
            onClick={() => {
              setLiked(!liked);
              onLike?.();
            }}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-medium",
              liked ? "border-destructive bg-destructive/10 text-destructive" : "border-border bg-transparent text-foreground"
            )}
          >
            <HeartIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {liked ? "Liked" : "Like"}
          </button>
          <button type="button" className="flex-1 rounded-md border border-border bg-transparent px-2 py-1.5 text-xs font-medium text-foreground">
            Comment
          </button>
          <button type="button" className="flex-1 rounded-md border border-border bg-transparent px-2 py-1.5 text-xs font-medium text-foreground">
            Share
          </button>
        </div>
      </div>
    );
  }
);

export default PostReactionCard;
