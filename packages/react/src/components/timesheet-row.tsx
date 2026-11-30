"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export type TimesheetStatus = "submitted" | "approved" | "rejected";
export interface TimesheetRowProps {
  name: string;
  period: string;
  /** Hours worked per day, in order. */
  days: readonly number[];
  /** Hours after which the week counts as overtime. Default 40. */
  overtimeAfter?: number;
  status?: TimesheetStatus;
  onApprove?: () => void;
  onReject?: () => void;
  className?: string;
}

const words: Record<TimesheetStatus, string> = { submitted: "Needs review", approved: "Approved", rejected: "Rejected" };

/** One person's week with total, overtime and Approve or Reject. The decision is shown as text. */
function TimesheetRow({ name, period, days, overtimeAfter = 40, status = "submitted", onApprove, onReject, className }: TimesheetRowProps) {
  const [st, setSt] = React.useState(status);
  React.useEffect(() => setSt(status), [status]);
  const total = days.reduce((a, b) => a + b, 0);
  const ot = Math.max(0, total - overtimeAfter);
  const max = Math.max(8, ...days);
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="min-w-32 flex-1"><p className="text-sm font-medium text-foreground">{name}</p><p className="text-xs text-muted-foreground">{period}</p></div>
      <div aria-hidden className="flex h-8 items-end gap-0.5">{days.map((d, i) => <span key={i} className="w-2 rounded-sm bg-primary/70" style={{ height: `${(d / max) * 100}%` }} />)}</div>
      <p className="text-sm tabular-nums text-foreground">{Math.round(total * 10) / 10} h{ot > 0 && <span className="ml-1 text-warning">+{Math.round(ot * 10) / 10} overtime</span>}</p>
      <p role="status" className={cn("text-sm font-medium", st === "approved" ? "text-success" : st === "rejected" ? "text-destructive" : "text-muted-foreground")}>{words[st]}</p>
      {st === "submitted" && (
        <div className="flex gap-1">
          <button type="button" aria-label={`Approve timesheet for ${name}`} className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setSt("approved"); onApprove?.(); }}>Approve</button>
          <button type="button" aria-label={`Reject timesheet for ${name}`} className={cn(smallBtn, "border border-border")} onClick={() => { setSt("rejected"); onReject?.(); }}>Reject</button>
        </div>
      )}
    </div>
  );
}

export { TimesheetRow };
