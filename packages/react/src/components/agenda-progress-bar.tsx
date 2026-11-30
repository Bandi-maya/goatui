"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgendaProgressItem {
  title: string;
  /** Minutes planned. */
  minutes: number;
  done?: boolean;
  current?: boolean;
}

export interface AgendaProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: AgendaProgressItem[];
}

const DEMO: AgendaProgressItem[] = [
  { title: "Welcome", minutes: 10, done: true },
  { title: "Roadmap", minutes: 20, done: true },
  { title: "Blockers", minutes: 15, current: true },
  { title: "Next steps", minutes: 15 },
];

/** Agenda progress bar: segments per item, sized by planned minutes. */
export const AgendaProgressBar = React.forwardRef<HTMLDivElement, AgendaProgressBarProps>(function AgendaProgressBar(
  { className, items = DEMO, ...props }, ref
) {
  const total = items.reduce((a, i) => a + i.minutes, 0);
  const doneMin = items.filter((i) => i.done).reduce((a, i) => a + i.minutes, 0);
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div
        role="img"
        aria-label={`Agenda progress: ${doneMin} of ${total} minutes covered`}
        className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full"
      >
        {items.map((i) => (
          <span
            key={i.title}
            title={`${i.title} (${i.minutes}m)`}
            className={cn(
              "h-full",
              i.done ? "bg-primary" : i.current ? "animate-pulse bg-primary/50 motion-reduce:animate-none" : "bg-muted",
              i === items[0] && "rounded-l-full",
              i === items[items.length - 1] && "rounded-r-full"
            )}
            style={{ width: `${(i.minutes / total) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
        <span className="min-w-0 flex-1 break-words">
          {items.find((i) => i.current)?.title ?? (doneMin === total ? "Done" : "Not started")}
        </span>
        <span className="shrink-0 tabular-nums">
          {doneMin}/{total} min
        </span>
      </div>
    </div>
  );
});
