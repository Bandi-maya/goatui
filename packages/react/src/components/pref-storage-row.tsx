import * as React from "react";
import { cn } from "../lib/utils";
import { prefFormatBytes } from "./pref-utils";

export interface PrefStorageSegment { id: string; label: string; bytes: number }
export interface PrefStorageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  used: number;
  total: number;
  /** Optional split of `used`. Shown as a legend with sizes. */
  segments?: readonly PrefStorageSegment[];
  label?: string;
  onManage?: () => void;
}

/** Storage used of total, with a progressbar. At 90% or more the text says it is almost full. */
const PrefStorageRow = React.forwardRef<HTMLDivElement, PrefStorageRowProps>(({ used, total, segments = [], label = "Storage", onManage, className, ...props }, ref) => {
  const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((used / total) * 100))) : 0;
  const full = pct >= 90;
  return (
    <div ref={ref} className={cn("grid max-w-md gap-2 py-2", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{prefFormatBytes(used)} of {prefFormatBytes(total)}</p>
      </div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-valuetext={`${pct}% used`} className="h-2 overflow-hidden rounded-full bg-muted">
        <div style={{ width: `${pct}%` }} className={cn("h-full rounded-full motion-reduce:transition-none", full ? "bg-destructive" : "bg-primary")} />
      </div>
      {full && <p role="status" className="text-xs text-destructive">Almost full. Free up space or get more.</p>}
      {segments.length > 0 && <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">{segments.map((s) => <li key={s.id}>{s.label} {prefFormatBytes(s.bytes)}</li>)}</ul>}
      {onManage && <div><button type="button" onClick={onManage} className="min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Manage storage</button></div>}
    </div>
  );
});
PrefStorageRow.displayName = "PrefStorageRow";
export { PrefStorageRow };
