"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BulkActionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** How many issues are selected. The bar hides at 0. */
  count: number;
  statuses?: string[];
  assignees?: string[];
  onSetStatus?: (status: string) => void;
  onAssign?: (assignee: string) => void;
  /** Called after the user confirms Delete. */
  onDeleteSelected?: () => void;
  onClear?: () => void;
}

const sel = "h-11 min-w-0 rounded-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** A bar that appears when issues are selected. It shows the count, sets status or assignee for all of them, and deletes only after a second press on Confirm. */
const BulkActionBar = React.forwardRef<HTMLDivElement, BulkActionBarProps>(({ count, statuses = ["To do", "In progress", "In review", "Done"], assignees = [], onSetStatus, onAssign, onDeleteSelected, onClear, className, ...props }, ref) => {
  const [confirm, setConfirm] = React.useState(false);
  React.useEffect(() => { setConfirm(false); }, [count]);
  if (count <= 0) return null;
  return (
    <div ref={ref} role="toolbar" aria-label="Bulk actions" className={cn("flex w-[40rem] max-w-full flex-wrap items-center gap-2 rounded-3xl border border-border bg-card p-2 pl-4 shadow-md", className)} {...props}>
      <span role="status" className="mr-auto text-sm font-semibold tabular-nums text-foreground">{count} selected</span>
      <select aria-label="Set status for selected" value="" onChange={(e) => e.target.value && onSetStatus?.(e.target.value)} className={sel}><option value="">Set status</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
      {assignees.length > 0 && <select aria-label="Assign selected" value="" onChange={(e) => e.target.value && onAssign?.(e.target.value)} className={sel}><option value="">Assign</option>{assignees.map((s) => <option key={s}>{s}</option>)}</select>}
      {confirm ? (
        <><button type="button" onClick={() => { setConfirm(false); onDeleteSelected?.(); }} className="inline-flex h-11 items-center rounded-full bg-red-500 px-4 text-sm font-medium text-white transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Confirm delete</button><button type="button" onClick={() => setConfirm(false)} className="inline-flex h-11 items-center rounded-full px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Cancel</button></>
      ) : <button type="button" onClick={() => setConfirm(true)} className="inline-flex h-11 items-center rounded-full border border-border px-4 text-sm font-medium text-red-500 transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Delete</button>}
      <button type="button" onClick={onClear} className="inline-flex h-11 items-center rounded-full px-3 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Clear</button>
    </div>
  );
});
BulkActionBar.displayName = "BulkActionBar";
export { BulkActionBar };
