"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BookFormat = "hardcover" | "paperback" | "ebook" | "audio";

export interface FormatAvailabilityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  availability?: Partial<Record<BookFormat, "available" | "waitlist" | "unavailable">>;
}

const FORMAT_LABEL: Record<BookFormat, string> = {
  hardcover: "Hardcover",
  paperback: "Paperback",
  ebook: "eBook",
  audio: "Audiobook",
};

const AV_TONE = {
  available: "text-success",
  waitlist: "text-warning",
  unavailable: "text-muted-foreground/50",
} as const;

const AV_LABEL = {
  available: "on shelf",
  waitlist: "waitlist",
  unavailable: "not held",
} as const;

/** Format availability row: which formats of a title the library holds. */
export const FormatAvailabilityRow = React.forwardRef<HTMLDivElement, FormatAvailabilityRowProps>(function FormatAvailabilityRow(
  {
    className,
    title = "Tides of Glass",
    availability = { hardcover: "available", paperback: "waitlist", ebook: "available", audio: "unavailable" },
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{title}</p>
      <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1" aria-label={`Formats of ${title}`}>
        {(Object.keys(FORMAT_LABEL) as BookFormat[]).map((f) => {
          const av = availability[f] ?? "unavailable";
          return (
            <li key={f} className="flex items-center gap-1 text-xs">
              <span className={cn("size-1.5 rounded-full bg-current", AV_TONE[av])} aria-hidden="true" />
              <span className="text-foreground">{FORMAT_LABEL[f]}</span>
              <span className={cn("tabular-nums", AV_TONE[av])}>{AV_LABEL[av]}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
