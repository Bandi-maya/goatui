"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripJournalEntryRowProps extends Base {
  /** Date text passed in. */
  date: string;
  title: string;
  /** First lines of the entry. */
  excerpt?: string;
  /** Word count, passed in. */
  words?: number;
  onOpen?: () => void;
}

/** Journal entry row with date, title, excerpt and word count. A button when onOpen is set. */
export const TripJournalEntryRow = React.forwardRef<HTMLElement, TripJournalEntryRowProps>(({ date, title, excerpt, words, onOpen, className, label, ...props }, ref) => {
  const cls = cn("box-border block w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5 text-left", className);
  const inner = <><span className="flex items-baseline justify-between gap-2"><span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? title}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span></span>{excerpt && <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">{excerpt}</span>}{words !== undefined && <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground">{words} words</span>}</>;
  return onOpen
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onOpen} aria-label={`Open entry: ${title}, ${date}`} className={cn(cls, "appearance-none transition-transform active:scale-[0.99] motion-reduce:active:scale-100 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>
    : <div ref={ref as React.Ref<HTMLDivElement>} className={cls} {...(props as React.HTMLAttributes<HTMLDivElement>)}>{inner}</div>;
});
TripJournalEntryRow.displayName = "TripJournalEntryRow";
