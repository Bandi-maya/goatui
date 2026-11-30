"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface QuietHours {
  enabled: boolean;
  /** HH:MM, 24-hour. */
  from: string;
  to: string;
}
export interface QuietHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: QuietHours;
  defaultValue?: QuietHours;
  onValueChange?: (value: QuietHours) => void;
  label?: string;
  description?: string;
}

/** Switch plus two time fields for do-not-disturb hours. The time fields are disabled while it is off. */
const QuietHoursRow = React.forwardRef<HTMLDivElement, QuietHoursRowProps>(
  ({ value, defaultValue = { enabled: false, from: "22:00", to: "07:00" }, onValueChange, label = "Quiet hours", description = "Pause push and sound during these hours.", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<QuietHours>(defaultValue);
    const cur = value ?? inner;
    const set = (p: Partial<QuietHours>) => { const n = { ...cur, ...p }; setInner(n); onValueChange?.(n); };
    const field = "h-8 rounded-md border border-border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
    return (
      <div ref={ref} role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-border bg-card p-3 text-card-foreground", className)} {...props}>
        <div className="min-w-0 flex-1 basis-48">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <label className="flex items-center gap-2 text-sm">From <input type="time" aria-label={`${label} from`} value={cur.from} disabled={!cur.enabled} onChange={(e) => set({ from: e.target.value })} className={field} /></label>
        <label className="flex items-center gap-2 text-sm">To <input type="time" aria-label={`${label} to`} value={cur.to} disabled={!cur.enabled} onChange={(e) => set({ to: e.target.value })} className={field} /></label>
        <button type="button" role="switch" aria-checked={cur.enabled} aria-label={`${label} on`} onClick={() => set({ enabled: !cur.enabled })}
          className={cn("relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur.enabled ? "bg-primary" : "bg-muted")}>
          <span aria-hidden className={cn("absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all motion-reduce:transition-none", cur.enabled ? "left-[18px]" : "left-0.5")} />
        </button>
      </div>
    );
  }
);
QuietHoursRow.displayName = "QuietHoursRow";
export { QuietHoursRow };
