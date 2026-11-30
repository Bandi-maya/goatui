"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusChip } from "../lib/table-shared";

export interface TimelineActivityEvent {
  time: string;
  text: string;
  tag?: string;
}

export interface TimelineActivityGroup {
  date: string;
  events: TimelineActivityEvent[];
}

export interface TimelineActivityTableProps extends React.HTMLAttributes<HTMLDivElement> {
  groups?: TimelineActivityGroup[];
}

const DEMO_GROUPS: TimelineActivityGroup[] = [
  {
    date: "Nov 24",
    events: [
      { time: "09:12", text: "Asha pushed Buttons v3", tag: "Release" },
      { time: "10:48", text: "Rohan opened PR #111822", tag: "Code" },
      { time: "12:05", text: "Meera approved Cards spec", tag: "Review" },
    ],
  },
  {
    date: "Nov 23",
    events: [
      { time: "16:22", text: "Dev fixed focus rings", tag: "A11y" },
      { time: "18:40", text: "Sana exported token JSON", tag: "Tokens" },
    ],
  },
];

/** Activity rows grouped under date headings along a timeline. */
const TimelineActivityTable = React.forwardRef<HTMLDivElement, TimelineActivityTableProps>(
  ({ groups = DEMO_GROUPS, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {groups.map((g) => (
        <div key={g.date} className="mb-4 last:mb-0">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{g.date}</p>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-[13px]">
              <tbody className="divide-y divide-border">
                {g.events.map((e) => (
                  <tr key={e.time + e.text} className="transition-colors hover:bg-muted/40">
                    <td className="w-16 px-3 py-2.5 tabular-nums text-muted-foreground">{e.time}</td>
                    <td className="px-3 py-2.5 text-foreground">{e.text}</td>
                    <td className="w-24 px-3 py-2.5">{e.tag && <StatusChip tone="accent">{e.tag}</StatusChip>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
);
TimelineActivityTable.displayName = "TimelineActivityTable";

export { TimelineActivityTable };
