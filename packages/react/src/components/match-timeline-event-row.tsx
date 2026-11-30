"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface TimelineEvent {
  id: string;
  minute: number;
  side: "home" | "away";
  kind: "goal" | "yellow" | "red" | "sub";
  text: string;
}

const KIND_ICON: Record<TimelineEvent["kind"], { label: string; cls: string }> = {
  goal: { label: "G", cls: "bg-success/10 text-success" },
  yellow: { label: "Y", cls: "bg-warning/10 text-warning" },
  red: { label: "R", cls: "bg-destructive/10 text-destructive" },
  sub: { label: "S", cls: "bg-primary/10 text-primary" },
};

const DEFAULT_EVENTS: TimelineEvent[] = [
  { id: "t1", minute: 12, side: "home", kind: "goal", text: "Chhangte opens the scoring" },
  { id: "t2", minute: 38, side: "away", kind: "yellow", text: "Roshan late on Thapa" },
  { id: "t3", minute: 54, side: "home", kind: "sub", text: "Rahim Ali on for Crivellaro" },
];

/** Single-lane match timeline: minute rail, side marker, event text. */
export interface MatchTimelineEventRowProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: TimelineEvent[];
}

export const MatchTimelineEventRow = React.forwardRef<HTMLDivElement, MatchTimelineEventRowProps>(
  function MatchTimelineEventRow({ className, events = DEFAULT_EVENTS, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Match timeline</h4>
        <ul className="mt-3 space-y-0">
          {events.map((e, i) => {
            const meta = KIND_ICON[e.kind];
            return (
              <li key={e.id} className="relative flex gap-3 pb-3 last:pb-0">
                {i < events.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[3.15rem] top-6 h-full w-px bg-border" />
                )}
                <span className="w-7 shrink-0 pt-0.5 text-right text-xs font-medium text-muted-foreground tabular-nums">
                  {e.minute}&prime;
                </span>
                <span className={cn("z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold", meta.cls)}>
                  {meta.label}
                </span>
                <span className="min-w-0 flex-1 text-sm leading-snug text-foreground">
                  {e.text}
                  <span className="ml-1.5 text-[10px] uppercase text-muted-foreground">{e.side}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex items-center gap-1.5 border-t border-dashed border-border pt-2.5 text-[11px] text-muted-foreground">
          <CheckIcon className="h-3 w-3 text-success" aria-hidden="true" />
          Full time after 90&prime; + 4
        </div>
      </div>
    );
  }
);

export default MatchTimelineEventRow;
