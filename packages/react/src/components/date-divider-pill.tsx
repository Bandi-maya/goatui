"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DateDividerPillProps extends React.HTMLAttributes<HTMLDivElement> {
  date: Date;
  /** Reference time for Today and Yesterday. Defaults to now. */
  now?: Date;
  locale?: string;
}

const day = (d: Date) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

/** A centred date pill between groups of messages, with a hairline either side. It reads Today, Yesterday, a weekday within the last week, or the full date. */
const DateDividerPill = React.forwardRef<HTMLDivElement, DateDividerPillProps>(({ date, now, locale = "en-GB", className, ...props }, ref) => {
  const diff = day(now ?? new Date()) - day(date);
  const label = diff === 0 ? "Today" : diff === 1 ? "Yesterday" : diff > 1 && diff < 7 ? date.toLocaleDateString(locale, { weekday: "long" }) : date.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  return (
    <div ref={ref} role="separator" aria-label={label} className={cn("flex items-center gap-3", className)} {...props}>
      <span aria-hidden className="h-px flex-1 bg-border" />
      <time dateTime={date.toISOString().slice(0, 10)} className="rounded-md border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">{label}</time>
      <span aria-hidden className="h-px flex-1 bg-border" />
    </div>
  );
});
DateDividerPill.displayName = "DateDividerPill";

export { DateDividerPill };
