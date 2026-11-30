"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, PinIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface ColumnPeekColumn {
  key: string;
  label: string;
}

export interface ColumnPeekTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  title?: string;
  columns?: ColumnPeekColumn[];
  /** Row objects keyed by column key, plus a "name" row label. */
  rows?: Record<string, string | number>[];
  /** Initially pinned column key. */
  defaultPinned?: string | null;
  hint?: string;
}

const DEMO_COLUMNS: ColumnPeekColumn[] = [
  { key: "mat", label: "Mat" },
  { key: "runs", label: "Runs" },
  { key: "avg", label: "Avg" },
  { key: "hundreds", label: "100s" },
  { key: "sr", label: "SR" },
];
const DEMO_ROWS: Record<string, string | number>[] = [
  { name: "S Gill", mat: 12, runs: 890, avg: "74.1", hundreds: 4, sr: "141.2" },
  { name: "V Kohli", mat: 12, runs: 741, avg: "61.7", hundreds: 3, sr: "138.9" },
  { name: "R Sharma", mat: 11, runs: 640, avg: "58.1", hundreds: 2, sr: "152.4" },
  { name: "K Rahul", mat: 12, runs: 602, avg: "54.7", hundreds: 1, sr: "136.0" },
  { name: "S Dube", mat: 10, runs: 388, avg: "43.1", hundreds: 0, sr: "147.8" },
];

/** Wide table paged in column windows: chevrons slide the window, tapping a header pins that column beside the name. */
const ColumnPeekTable = React.forwardRef<HTMLDivElement, ColumnPeekTableProps>(
  ({ title = "Season stats", columns = DEMO_COLUMNS, rows = DEMO_ROWS, defaultPinned = "runs", hint, className, ...props }, ref) => {
    const [pinned, setPinned] = React.useState<string | null>(defaultPinned);
    const [start, setStart] = React.useState(0);

    const rest = columns.filter((c) => c.key !== pinned);
    const winSize = pinned ? 2 : 3;
    const windowCols = Array.from({ length: Math.min(winSize, rest.length) }, (_, i) => rest[(start + i) % rest.length]);
    const pinnedCol = pinned ? columns.find((c) => c.key === pinned) ?? null : null;
    const visible = pinnedCol ? [pinnedCol, ...windowCols] : windowCols;

    const nudge = (dir: number) => setStart((s) => (s + dir + rest.length) % Math.max(1, rest.length));
    const togglePin = (k: string) => {
      setPinned((p) => (p === k ? null : k));
      setStart(0);
    };

    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card p-3", className)} {...props}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-bold text-foreground">{title}</span>
          <span className="flex gap-1">
            <button type="button" onClick={() => nudge(-1)} aria-label="Previous columns" className={cn("grid size-8 place-items-center rounded-md border border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
              <ChevronLeftIcon size={14} />
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Next columns" className={cn("grid size-8 place-items-center rounded-md border border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
              <ChevronRightIcon size={14} />
            </button>
          </span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full table-fixed border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Player</th>
                {visible.map((c) => {
                  const isPin = c.key === pinned;
                  return (
                    <th key={c.key} className={cn("px-2.5 py-2", isPin && "bg-primary/[0.06]")}>
                      <button
                        type="button"
                        onClick={() => togglePin(c.key)}
                        aria-pressed={isPin}
                        aria-label={isPin ? `Unpin ${c.label}` : `Pin ${c.label}`}
                        title={isPin ? `Unpin ${c.label}` : `Pin ${c.label}`}
                        className={cn(
                          "inline-flex items-center gap-1 rounded text-[11px] font-bold uppercase tracking-wider transition-colors",
                          isPin ? "text-primary" : "text-muted-foreground hover:text-foreground",
                          FOCUS_RING
                        )}
                      >
                        {c.label}
                        <PinIcon size={10} />
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody key={visible.map((c) => c.key).join("-")} className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={String(r.name)} className="transition-colors hover:bg-muted/40">
                  <td className="px-2.5 py-2 font-semibold text-foreground">{r.name}</td>
                  {visible.map((c) => (
                    <td key={c.key} className={cn("px-2.5 py-2 text-right tabular-nums text-foreground", c.key === pinned && "bg-primary/[0.06]")}>
                      {r[c.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {hint ?? `Chevrons peek across columns. Tap a header to pin it. Pinned: ${pinned ?? "none"}.`}
        </p>
      </div>
    );
  }
);
ColumnPeekTable.displayName = "ColumnPeekTable";

export { ColumnPeekTable };
