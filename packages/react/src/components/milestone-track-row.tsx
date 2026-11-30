import * as React from "react";
import { cn } from "../lib/utils";

export type MilestoneHealth = "on-track" | "at-risk" | "late" | "done";
export interface MilestoneTrackRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  due: string;
  /** Percent complete, 0 to 100. */
  progress: number;
  health?: MilestoneHealth;
  /** Issues closed and total. */
  issues?: { closed: number; total: number };
}

const tone: Record<MilestoneHealth, { bar: string; text: string; label: string }> = { "on-track": { bar: "bg-emerald-500", text: "text-emerald-600", label: "On track" }, "at-risk": { bar: "bg-amber-400", text: "text-amber-600", label: "At risk" }, late: { bar: "bg-red-500", text: "text-red-500", label: "Late" }, done: { bar: "bg-sky-500", text: "text-sky-600", label: "Done" } };

/** A milestone as a row: a ring marker, name and due date, a progress track and a health word. Health is written, not only colored. */
const MilestoneTrackRow = React.forwardRef<HTMLElement, MilestoneTrackRowProps>(({ name, due, progress, health = "on-track", issues, className, ...props }, ref) => {
  const p = Math.min(Math.max(progress, 0), 100);
  const t = tone[health];
  return (
    <article ref={ref} className={cn("flex w-[40rem] max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-border bg-card px-4 py-3", className)} {...props}>
      <span aria-hidden className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2", health === "done" ? "border-sky-500 bg-sky-500" : "border-muted-foreground/50")}>{health === "done" && <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m2.500 6.500 2.500 2.500 4.500-5" /></svg>}</span>
      <div className="min-w-0 flex-1 basis-40"><h3 className="m-0 truncate text-sm font-semibold text-foreground">{name}</h3><p className="m-0 text-xs text-muted-foreground">Due {due}{issues ? " · " + issues.closed + " of " + issues.total + " issues" : ""}</p></div>
      <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
        <div role="progressbar" aria-label={name + " progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"><span className={cn("block h-full rounded-full transition-[width] duration-300", t.bar)} style={{ width: p + "%" }} /></div>
        <span className="w-9 shrink-0 text-right text-xs tabular-nums text-foreground">{p}%</span>
        <span className={cn("w-14 shrink-0 text-xs font-medium", t.text)}>{t.label}</span>
      </div>
    </article>
  );
});
MilestoneTrackRow.displayName = "MilestoneTrackRow";
export { MilestoneTrackRow };
