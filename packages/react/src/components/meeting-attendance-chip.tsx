"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AttendanceState = "present" | "remote" | "apologies" | "absent";

export interface MeetingAttendanceChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  name?: string;
  state?: AttendanceState;
}

const META: Record<AttendanceState, { label: string; tone: string }> = {
  present: { label: "In person", tone: "border-success/40 bg-success/10 text-success" },
  remote: { label: "Remote", tone: "border-primary/40 bg-primary/10 text-primary" },
  apologies: { label: "Apologies", tone: "border-warning/40 bg-warning/10 text-warning" },
  absent: { label: "Absent", tone: "border-destructive/40 bg-destructive/10 text-destructive" },
};

/** Meeting attendance chip: a director's name with how they attended. */
export const MeetingAttendanceChip = React.forwardRef<HTMLSpanElement, MeetingAttendanceChipProps>(function MeetingAttendanceChip(
  { className, name = "Arvind Kulkarni", state = "present", ...props }, ref
) {
  const m = META[state];
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", m.tone, className)} {...props}>
      <span className="break-words font-medium">{name}</span>
      <span className="opacity-80">{m.label}</span>
    </span>
  );
});
