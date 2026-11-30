"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import type { TimelineEvent } from "./flow-types";

export interface LiveFeedTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Newest first. New entries slide in at the top. */
  events: readonly TimelineEvent[];
  /** Shows the pulsing now-node while true. */
  live?: boolean;
}

/** Feed with a pulsing now-node. Events you prepend animate in and push the rest down. */
const LiveFeedTimeline = React.forwardRef<HTMLOListElement, LiveFeedTimelineProps>(({ events, live = true, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  return (
    <ol ref={ref} aria-live="polite" className={cn("m-0 list-none p-0 relative flex flex-col pl-6 before:absolute before:bottom-0 before:left-[7px] before:top-3 before:w-0.5 before:rounded-full before:bg-border", className)} {...props}>
      <li className="relative pb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <span aria-hidden className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center">
          {live && !reduce && <span className="absolute h-4 w-4 animate-ping rounded-full bg-primary opacity-40" />}
          <span className={cn("h-2.5 w-2.5 rounded-full", live ? "bg-primary" : "bg-muted-foreground")} />
        </span>
        {live ? "Live" : "Paused"}
      </li>
      <AnimatePresence initial={false}>
        {events.map((e) => (
          <motion.li
            key={e.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="relative pb-3"
          >
            <span aria-hidden className="absolute -left-6 top-1.5 ml-[3px] h-2.5 w-2.5 rounded-full border-2 border-border bg-background" />
            <p className="text-sm font-medium text-foreground">{e.title}</p>
            {e.date && <p className="text-xs tabular-nums text-muted-foreground">{e.date}</p>}
            {e.description && <p className="mt-0.5 text-sm text-muted-foreground">{e.description}</p>}
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
});
LiveFeedTimeline.displayName = "LiveFeedTimeline";

export { LiveFeedTimeline };
