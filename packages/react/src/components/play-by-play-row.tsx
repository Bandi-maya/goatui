"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayEvent {
  id: string;
  minute: number;
  text: string;
  kind: "goal" | "card" | "sub" | "chance";
}

const KIND_META: Record<PlayEvent["kind"], { label: string; cls: string }> = {
  goal: { label: "GOAL", cls: "bg-success/10 text-success" },
  card: { label: "CARD", cls: "bg-warning/10 text-warning" },
  sub: { label: "SUB", cls: "bg-primary/10 text-primary" },
  chance: { label: "CHANCE", cls: "bg-border text-muted-foreground" },
};

const DEFAULT_EVENTS: PlayEvent[] = [
  { id: "p1", minute: 67, text: "Chhangte curls one just wide of the far post", kind: "chance" },
  { id: "p2", minute: 61, text: "Rahim Ali replaces Crivellaro up front", kind: "sub" },
  { id: "p3", minute: 54, text: "Suresh booked for a late tackle in midfield", kind: "card" },
  { id: "p4", minute: 48, text: "Chhangte heads in the corner at the near post", kind: "goal" },
];

/** Play-by-play feed: newest first, minute + kind chip + description. */
export interface PlayByPlayRowProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: PlayEvent[];
}

export const PlayByPlayRow = React.forwardRef<HTMLDivElement, PlayByPlayRowProps>(
  function PlayByPlayRow({ className, events = DEFAULT_EVENTS, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Play by play</h4>
        <ul className="mt-3 space-y-2.5">
          {events.map((e) => {
            const meta = KIND_META[e.kind];
            return (
              <li key={e.id} className="flex items-start gap-2.5 text-sm">
                <span className="w-8 shrink-0 pt-0.5 text-right text-xs font-medium text-muted-foreground tabular-nums">
                  {e.minute}&prime;
                </span>
                <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold tracking-wide", meta.cls)}>
                  {meta.label}
                </span>
                <span className="min-w-0 flex-1 leading-snug text-foreground">{e.text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default PlayByPlayRow;
