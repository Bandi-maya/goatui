"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon, ChevronRightIcon } from "../lib/icons";

export interface ThreadReply {
  id: string;
  author: string;
  text: string;
  likes: number;
}

const DEFAULT_REPLIES: ThreadReply[] = [
  { id: "r1", author: "karthik_m", text: "Same, the weekly digest sold me.", likes: 12 },
  { id: "r2", author: "anika.rao", text: "Does it sync highlights though?", likes: 3 },
];

/** Comment thread row: parent comment with collapsible replies. */
export interface CommentThreadRowProps extends React.HTMLAttributes<HTMLDivElement> {
  author?: string;
  text?: string;
  likes?: number;
  replies?: ThreadReply[];
  defaultOpen?: boolean;
}

export const CommentThreadRow = React.forwardRef<HTMLDivElement, CommentThreadRowProps>(
  function CommentThreadRow(
    {
      className,
      author = "priya.codes",
      text = "The shelf view is nice but the search won me over.",
      likes = 84,
      replies = DEFAULT_REPLIES,
      defaultOpen = true,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(defaultOpen);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-2.5">
          <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
            {author[0].toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-foreground">{author}</p>
            <p className="mt-0.5 text-sm leading-snug text-foreground">{text}</p>
            <p className="mt-1 text-[11px] text-muted-foreground tabular-nums">{likes} likes</p>
          </div>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-2 inline-flex items-center gap-1 rounded-md border border-border bg-transparent px-2 py-1 text-[11px] font-medium text-primary"
        >
          {open ? (
            <ChevronDownIcon className="h-3 w-3" aria-hidden="true" />
          ) : (
            <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
          )}
          {open ? "Hide" : "View"} {replies.length} replies
        </button>
        {open && (
          <ul className="ml-6 mt-2 space-y-2 border-l border-dashed border-border pl-3">
            {replies.map((r) => (
              <li key={r.id}>
                <p className="text-xs font-medium text-foreground">{r.author}</p>
                <p className="text-sm leading-snug text-foreground">{r.text}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">{r.likes} likes</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

export default CommentThreadRow;
