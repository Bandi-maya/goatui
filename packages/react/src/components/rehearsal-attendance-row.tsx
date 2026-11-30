"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type RehearsalAttendance = "present" | "late" | "absent" | "excused";

export interface RehearsalAttendanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  member?: string;
  voicePart?: string;
  status?: RehearsalAttendance;
  onStatusChange?: (status: RehearsalAttendance) => void;
}

const OPTIONS: RehearsalAttendance[] = ["present", "late", "absent", "excused"];
const ON: Record<RehearsalAttendance, string> = {
  present: "border-success/40 bg-success/10 text-success",
  late: "border-warning/40 bg-warning/10 text-warning",
  absent: "border-destructive/40 bg-destructive/10 text-destructive",
  excused: "border-primary/40 bg-primary/10 text-primary",
};

/** Rehearsal attendance row: mark a choir member present, late, absent or excused. */
export const RehearsalAttendanceRow = React.forwardRef<HTMLDivElement, RehearsalAttendanceRowProps>(function RehearsalAttendanceRow(
  { className, member = "Samuel Joseph", voicePart = "Tenor", status = "present", onStatusChange, ...props }, ref
) {
  const [value, setValue] = React.useState(status);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{member} <span className="text-xs font-normal text-muted-foreground">· {voicePart}</span></p>
      <div role="radiogroup" aria-label={`${member} attendance`} className="mt-1.5 flex flex-wrap gap-1">
        {OPTIONS.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => { setValue(o); onStatusChange?.(o); }} className={cn("rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition-colors duration-150 ease-out motion-reduce:transition-none", value === o ? ON[o] : "border-border bg-background text-foreground", FOCUS_RING)}>{o}</button>
        ))}
      </div>
    </div>
  );
});
