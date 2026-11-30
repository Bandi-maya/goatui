"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ThreadCollapsedReplyRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Hidden message count. */
  count: number;
  /** Names of people in the hidden messages. */
  people?: string[];
  expanded?: boolean;
  onToggle?: () => void;
}

/** Collapsed replies row: "3 earlier messages from Sam and 2 others". */
export const ThreadCollapsedReplyRow = React.forwardRef<HTMLButtonElement, ThreadCollapsedReplyRowProps>(({ count, people = [], expanded = false, onToggle, className, label, ...props }, ref) => {
  const who = people.length === 0 ? "" : people.length === 1 ? ` from ${people[0]}` : people.length === 2 ? ` from ${people[0]} and ${people[1]}` : ` from ${people[0]} and ${people.length - 1} others`;
  return (
    <button ref={ref} type="button" aria-expanded={expanded} onClick={onToggle} className={cn("box-border flex h-10 w-full max-w-lg appearance-none items-center gap-2 rounded-xl border border-dashed border-border bg-transparent px-3 text-left text-xs font-medium text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      <span aria-hidden className={cn("transition-transform duration-150 motion-reduce:transition-none", expanded && "rotate-90")}>{"\u25B8"}</span>
      <span className="w-0 min-w-0 flex-1 truncate">{label ?? (expanded ? "Hide" : "Show")} {count} earlier {count === 1 ? "message" : "messages"}{who}</span>
    </button>
  );
});
ThreadCollapsedReplyRow.displayName = "ThreadCollapsedReplyRow";
