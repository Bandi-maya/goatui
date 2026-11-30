"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GuestbookEntryRowProps extends Base {
  guest: string;
  /** Date text. */
  date: string;
  /** Entry text, cut to two lines. */
  entry: string;
}

/** Guestbook entry row. The entry is cut to two lines. */
export const GuestbookEntryRow = React.forwardRef<HTMLDivElement, GuestbookEntryRowProps>(({ guest, date, entry, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? guest} · {date}</p>
      <p className="m-0 mt-1 line-clamp-2 break-words text-sm text-foreground">{entry}</p>
    </div>
  );
});
GuestbookEntryRow.displayName = "GuestbookEntryRow";
