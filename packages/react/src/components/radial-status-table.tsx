"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusChip, toneForStatus } from "../lib/table-shared";

export interface RadialStatusRow {
  name: string;
  /** 0-100. */
  pct: number;
  status?: string;
}

export interface RadialStatusTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: RadialStatusRow[];
  /** Ring diameter in px, default 44. */
  size?: number;
}

const DEMO_ROWS: RadialStatusRow[] = [
  { name: "Button family", pct: 100, status: "Done" },
  { name: "Card family", pct: 86, status: "Active" },
  { name: "Table family", pct: 64, status: "Active" },
  { name: "Docs pass", pct: 32, status: "Pending" },
];

/** Rows with an SVG progress ring and a status chip. */
const RadialStatusTable = React.forwardRef<HTMLDivElement, RadialStatusTableProps>(
  ({ rows = DEMO_ROWS, size = 44, className, ...props }, ref) => {
    const R = 16;
    const C = 2 * Math.PI * R;
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2.5">Workstream</th>
              <th className="px-3 py-2.5">Progress</th>
              <th className="px-3 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.name} className="transition-colors hover:bg-muted/40">
                <td className="px-3 py-2.5"><strong className="font-semibold text-foreground">{r.name}</strong></td>
                <td className="px-3 py-2.5">
                  <span className="relative inline-grid place-items-center" role="img" aria-label={`${r.pct}% complete`} style={{ width: size, height: size }}>
                    <svg width={size} height={size} viewBox="0 0 44 44" className="-rotate-90">
                      <circle cx="22" cy="22" r={R} fill="none" strokeWidth="4" className="stroke-muted" />
                      <circle
                        cx="22" cy="22" r={R} fill="none" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray={C}
                        strokeDashoffset={C * (1 - Math.min(100, Math.max(0, r.pct)) / 100)}
                        className={r.pct >= 100 ? "stroke-success" : "stroke-primary"}
                      />
                    </svg>
                    <b className="absolute text-[11px] font-bold tabular-nums text-foreground">{r.pct}</b>
                  </span>
                </td>
                <td className="px-3 py-2.5">
                  <StatusChip tone={toneForStatus(r.status ?? (r.pct >= 100 ? "Done" : r.pct >= 60 ? "Active" : "Pending"))}>
                    {r.status ?? (r.pct >= 100 ? "Done" : r.pct >= 60 ? "Active" : "Pending")}
                  </StatusChip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);
RadialStatusTable.displayName = "RadialStatusTable";

export { RadialStatusTable };
