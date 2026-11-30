"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Follow a thread: get notified of new top-level comments. */
export interface ThreadSubscribeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  threadTitle?: string;
  newCommentsSince?: number;
  defaultOn?: boolean;
  onChange?: (on: boolean) => void;
}

export const ThreadSubscribeRow = React.forwardRef<HTMLDivElement, ThreadSubscribeRowProps>(
  function ThreadSubscribeRow(
    {
      className,
      threadTitle = "What did you cook this week?",
      newCommentsSince = 23,
      defaultOn = true,
      onChange,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(defaultOn);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
            on ? "bg-primary/10 text-primary" : "bg-border text-muted-foreground"
          )}
          aria-hidden="true"
        >
          <BellIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">Following thread</p>
          <p className="truncate text-xs text-muted-foreground tabular-nums">
            {on ? `${newCommentsSince} new comments since you left` : "Notifications off"}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Follow this thread"
          onClick={() => {
            const next = !on;
            setOn(next);
            onChange?.(next);
          }}
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            on ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-all",
              on ? "left-[22px]" : "left-0.5"
            )}
          />
        </button>
      </div>
    );
  }
);

export default ThreadSubscribeRow;
