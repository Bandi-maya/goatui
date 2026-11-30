"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";
import { ChevronDownIcon } from "../lib/icons";
import type { ActivityItemWorker as ActivityItem } from "./activity-feed-worker";

export interface ThreadedActivity extends ActivityItem {
  /** Follow-up events shown when the thread is open. */
  replies?: readonly ActivityItem[];
}

export interface ThreadedActivityFeedProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onToggle"> {
  items: readonly ThreadedActivity[];
  /** Thread ids open on first render. */
  defaultOpen?: readonly string[];
  /** Called when a thread opens or closes. */
  onThreadToggle?: (id: string, open: boolean) => void;
}

/** Activity feed where an event can own a collapsible thread of follow-ups, joined by a rail. */
const ThreadedActivityFeed = React.forwardRef<HTMLUListElement, ThreadedActivityFeedProps>(({ items, defaultOpen = [], onThreadToggle, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState<ReadonlySet<string>>(new Set(defaultOpen));
  const toggle = (id: string) => {
    const next = new Set(open);
    const was = next.has(id);
    if (was) next.delete(id); else next.add(id);
    setOpen(next);
    onThreadToggle?.(id, !was);
  };
  const line = (it: ActivityItem) => (
    <p className="text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{it.actor}</span> {it.action}{it.target && <> <span className="font-medium text-foreground">{it.target}</span></>}
      <time className="ml-2 text-xs tabular-nums">{it.time}</time>
    </p>
  );
  return (
    <ul ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      {items.map((it) => {
        const n = it.replies?.length ?? 0;
        const isOpen = open.has(it.id);
        return (
          <li key={it.id} className="flex gap-3">
            <Initials name={it.actor} src={it.avatarSrc} />
            <div className="min-w-0 flex-1">
              {line(it)}
              {n > 0 && (
                <button type="button" aria-expanded={isOpen} onClick={() => toggle(it.id)} className="mt-1 inline-flex h-8 items-center gap-1 rounded-md pr-2 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
                  {isOpen ? "Hide" : "Show"} {n} {n === 1 ? "reply" : "replies"}
                </button>
              )}
              <AnimatePresence initial={false}>
                {isOpen && n > 0 && (
                  <motion.ul initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }} className="ml-1 overflow-hidden border-l-2 border-border pl-4">
                    {it.replies!.map((r) => <li key={r.id} className="py-1.5">{line(r)}</li>)}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ul>
  );
});
ThreadedActivityFeed.displayName = "ThreadedActivityFeed";

export { ThreadedActivityFeed };
