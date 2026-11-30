"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type AttendanceMark = "present" | "absent" | "late" | "excused" | null;
export interface AttendanceStudent {
  id: string;
  name: string;
  /** One mark per day column. */
  marks: AttendanceMark[];
}
export interface AttendanceGridProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  days: string[];
  students: AttendanceStudent[];
  /** Called with the next mark when a cell is pressed. Cycles present, late, absent, excused, empty. */
  onMark: (studentId: string, dayIndex: number, next: AttendanceMark) => void;
}

const CYCLE: AttendanceMark[] = ["present", "late", "absent", "excused", null];
const STYLE: Record<string, { cls: string; text: string; name: string }> = {
  present: { cls: "bg-success/20 text-success", text: "P", name: "Present" },
  late: { cls: "bg-warning/25 text-foreground", text: "L", name: "Late" },
  absent: { cls: "bg-destructive/20 text-destructive", text: "A", name: "Absent" },
  excused: { cls: "bg-primary/15 text-primary", text: "E", name: "Excused" },
  none: { cls: "bg-muted text-muted-foreground", text: "", name: "Not marked" },
};

/** Roster by day grid. Each cell cycles through present, late, absent, excused. The letter and the color both carry the mark. */
export const AttendanceGrid = React.forwardRef<HTMLDivElement, AttendanceGridProps>(({ days, students, onMark, className, label = "Attendance", ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-full overflow-x-auto", className)} {...props}>
    <table aria-label={label} className="border-separate border-spacing-1 text-xs">
      <thead>
        <tr>
          <th scope="col" className="px-1 text-left font-medium text-muted-foreground">Student</th>
          {days.map((d) => (<th key={d} scope="col" className="px-1 text-center font-medium text-muted-foreground">{d}</th>))}
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <th scope="row" className="whitespace-nowrap pr-3 text-left font-medium text-foreground">{s.name}</th>
            {days.map((d, i) => {
              const m = s.marks[i] ?? null;
              const st = STYLE[m ?? "none"];
              const next = CYCLE[(CYCLE.indexOf(m) + 1) % CYCLE.length];
              return (
                <td key={d} className="p-0">
                  <button type="button" aria-label={`${s.name}, ${d}: ${st.name}`} onClick={() => onMark(s.id, i, next)} className={cn("grid h-8 w-8 appearance-none place-items-center rounded-md border-0 p-0 text-xs font-semibold transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", st.cls)}>{st.text}</button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
));
AttendanceGrid.displayName = "AttendanceGrid";
