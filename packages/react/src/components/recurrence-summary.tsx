import * as React from "react";
import { cn } from "../lib/utils";
import { fmtDate } from "../lib/cal-utils";

export interface RecurrenceRule {
  freq: "daily" | "weekly" | "monthly" | "yearly";
  /** Every n units. Default 1. */
  interval?: number;
  /** Weekdays for weekly rules, 0 = Sunday. */
  byDay?: number[];
  /** Day of the month for monthly rules. */
  monthDay?: number;
  /** Last date, YYYY-MM-DD. */
  until?: string;
  /** Number of occurrences. */
  count?: number;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const UNIT = { daily: "day", weekly: "week", monthly: "month", yearly: "year" } as const;
const ord = (n: number) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

/** Plain-English summary of a rule, for example "Every 2 weeks on Mon, Wed until Mar 3, 2027". */
export function summarizeRecurrence(rule: RecurrenceRule, locale = "en-US"): string {
  const n = rule.interval && rule.interval > 1 ? rule.interval : 1;
  let s = n === 1 ? (rule.freq === "daily" ? "Every day" : `Every ${UNIT[rule.freq]}`) : `Every ${n} ${UNIT[rule.freq]}s`;
  if (rule.freq === "weekly" && rule.byDay?.length) s += ` on ${[...rule.byDay].sort((a, b) => a - b).map((d) => DAYS[d]).join(", ")}`;
  if (rule.freq === "monthly" && rule.monthDay) s += ` on the ${ord(rule.monthDay)}`;
  if (rule.until) s += ` until ${fmtDate(rule.until, { month: "short", day: "numeric", year: "numeric" }, locale)}`;
  else if (rule.count) s += `, ${rule.count} time${rule.count > 1 ? "s" : ""}`;
  return s;
}

export interface RecurrenceSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  rule: RecurrenceRule;
  onEdit?: () => void;
  editLabel?: string;
  locale?: string;
}

/** One-line row with a repeat icon, the rule in words and an optional Edit button. */
const RecurrenceSummary = React.forwardRef<HTMLDivElement, RecurrenceSummaryProps>(
  ({ rule, onEdit, editLabel = "Edit", locale, className, ...props }, ref) => (
    <div ref={ref} className={cn("flex min-w-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm text-card-foreground", className)} {...props}>
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted-foreground"><path d="M17 2l4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></svg>
      <span className="min-w-0 flex-1 truncate">{summarizeRecurrence(rule, locale)}</span>
      {onEdit ? <button type="button" onClick={onEdit} className="rounded px-2 py-0.5 text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{editLabel}</button> : null}
    </div>
  )
);
RecurrenceSummary.displayName = "RecurrenceSummary";
export { RecurrenceSummary };
