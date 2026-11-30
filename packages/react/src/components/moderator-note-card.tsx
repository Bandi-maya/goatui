"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Author-side moderation note: what was removed, why, appeal path. */
export interface ModeratorNoteCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAppeal"> {
  postTitle?: string;
  rule?: string;
  community?: string;
  onAppeal?: () => void;
}

export const ModeratorNoteCard = React.forwardRef<HTMLDivElement, ModeratorNoteCardProps>(
  function ModeratorNoteCard(
    {
      className,
      postTitle = "Best biryani in Ambattur, fight me",
      rule = "Rule 4 - no duplicate posts",
      community = "r/chennaifoodies",
      onAppeal,
      ...props
    },
    ref
  ) {
    const [appealed, setAppealed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-warning bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-warning">
          Removed by moderators
        </span>
        <p className="mt-2 text-sm text-foreground">
          Your post <span className="font-medium">"{postTitle}"</span> was removed from {community}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{rule}. Reposts of the same spot within a week get merged.</p>
        {appealed ? (
          <p role="status" className="mt-2.5 text-xs font-medium text-success">
            Appeal sent. A moderator will reply in modmail.
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              setAppealed(true);
              onAppeal?.();
            }}
            className="mt-2.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
          >
            Appeal this removal
          </button>
        )}
      </div>
    );
  }
);

export default ModeratorNoteCard;
