"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface BusyBlock {
  /** Start hour, fractional ok, e.g. 9.5. */
  start: number;
  end: number;
  label?: string;
}

export interface PersonBusy {
  name: string;
  blocks: BusyBlock[];
}

export interface TeamFreeBusyBarProps extends React.HTMLAttributes<HTMLDivElement> {
  people?: PersonBusy[];
  /** Window shown, in hours. Default 8-18. */
  startHour?: number;
  endHour?: number;
}

const DEMO: PersonBusy[] = [
  { name: "Bandi Maya", blocks: [{ start: 9, end: 10.5, label: "Standup" }, { start: 13, end: 14 }] },
  { name: "Priya Rao", blocks: [{ start: 10, end: 11 }, { start: 15, end: 16.5 }] },
  { name: "Tom Aldis", blocks: [{ start: 8, end: 9 }, { start: 12, end: 13 }] },
];

/** Free/busy bars for several people across a shared hour window. */
export const TeamFreeBusyBar = React.forwardRef<HTMLDivElement, TeamFreeBusyBarProps>(function TeamFreeBusyBar(
  { className, people = DEMO, startHour = 8, endHour = 18, ...props }, ref
) {
  const span = endHour - startHour;
  const ticks: number[] = [];
  for (let h = startHour; h <= endHour; h += 2) ticks.push(h);
  return (
    <div ref={ref} className={cn("w-full space-y-2", className)} {...props}>
      {people.map((p) => (
        <div key={p.name} className="flex items-center gap-3">
          <span className="flex w-32 shrink-0 items-center gap-2">
            <InitialsAvatar name={p.name} size={20} />
            <span className="truncate text-xs font-medium text-foreground">{p.name}</span>
          </span>
          <span
            role="img"
            aria-label={`${p.name}: busy ${p.blocks.map((b) => `${b.start}-${b.end}`).join(", ") || "never"}`}
            className="relative h-5 min-w-0 flex-1 overflow-hidden rounded-md bg-muted/60"
          >
            {p.blocks.map((b, i) => (
              <span
                key={i}
                title={b.label}
                className="absolute top-0 h-full rounded-sm bg-warning/70"
                style={{ left: `${((b.start - startHour) / span) * 100}%`, width: `${((b.end - b.start) / span) * 100}%` }}
              />
            ))}
          </span>
        </div>
      ))}
      <div className="flex pl-35">
        <div className="relative h-4 min-w-0 flex-1 text-[10px] tabular-nums text-muted-foreground">
          {ticks.map((h) => (
            <span key={h} className="absolute -translate-x-1/2" style={{ left: `${((h - startHour) / span) * 100}%` }}>
              {String(h).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});
