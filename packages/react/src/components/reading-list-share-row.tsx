"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface ReadingListShareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onCopy"> {
  listName?: string;
  bookCount?: number;
  sharedWith?: number;
  onShare?: () => void;
}

/** Reading list share row: list name, size and share or copy-link action. */
export const ReadingListShareRow = React.forwardRef<HTMLDivElement, ReadingListShareRowProps>(function ReadingListShareRow(
  { className, listName = "Cozy mysteries for December", bookCount = 9, sharedWith = 3, onShare, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  const share = () => {
    onShare?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-muted-foreground" aria-hidden="true">
        <path d="M4 4h13a3 3 0 013 3v13a1 1 0 01-1.45.9L16 19.3l-2.55 1.6a1 1 0 01-1 0L10 19.3l-2.55 1.6a1 1 0 01-1 0L4 19.3V4zm2 2v11.9l1.55-.97a1 1 0 011 0L11 18.5l2.55-1.57a1 1 0 011 0L17 18.5V7a1 1 0 00-1-1H6z" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{listName}</p>
        <p className="break-words text-xs text-muted-foreground">
          {bookCount} books · {sharedWith > 0 ? `shared with ${sharedWith} people` : "only you"}
        </p>
      </div>
      <button
        type="button"
        onClick={share}
        className={cn(
          "flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
          copied ? "bg-success/10 text-success" : "bg-primary/10 text-primary hover:bg-primary/15",
          FOCUS_RING
        )}
      >
        {copied && <TickIcon size={10} />}
        {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
});
