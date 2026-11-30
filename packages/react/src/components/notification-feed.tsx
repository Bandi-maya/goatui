"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface FeedNotification {
  id: string;
  actor: string;
  text: string;
  time: string;
  /** Day bucket used for the group heading, for example "Today". */
  group: string;
  read?: boolean;
}

export interface NotificationFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly FeedNotification[];
  onRead?: (id: string) => void;
  onMarkAllRead?: () => void;
}

/** Notifications grouped by day. Unread rows carry a dot. Pressing a row marks it read, and the header marks all. */
const NotificationFeed = React.forwardRef<HTMLDivElement, NotificationFeedProps>(({ items, onRead, onMarkAllRead, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [seen, setSeen] = React.useState<ReadonlySet<string>>(new Set());
  const isRead = (n: FeedNotification) => n.read || seen.has(n.id);
  const unread = items.filter((n) => !isRead(n)).length;
  const groups: [string, FeedNotification[]][] = [];
  for (const n of items) { const g = groups.find((x) => x[0] === n.group); if (g) g[1].push(n); else groups.push([n.group, [n]]); }
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <p className="text-sm font-medium text-foreground">Notifications <span aria-live="polite" className="ml-1 text-xs tabular-nums text-muted-foreground">{unread} unread</span></p>
        <button type="button" disabled={unread === 0} onClick={() => { setSeen(new Set(items.map((n) => n.id))); onMarkAllRead?.(); }} className="h-9 rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Mark all read</button>
      </div>
      {groups.map(([g, list]) => (
        <section key={g} aria-label={g}>
          <h3 className="px-3 pt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{g}</h3>
          <ul>
            {list.map((n) => (
              <li key={n.id}>
                <button type="button" onClick={() => { if (!isRead(n)) { setSeen((s) => new Set(s).add(n.id)); onRead?.(n.id); } }} className="flex min-h-12 w-full items-start gap-3 px-3 py-2 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <Initials name={n.actor} size={32} />
                  <span className="min-w-0 flex-1 text-sm text-foreground"><span className="font-medium">{n.actor}</span> <span className="text-muted-foreground">{n.text}</span><span className="block text-xs text-muted-foreground">{n.time}</span></span>
                  <AnimatePresence>{!isRead(n) && <motion.span aria-label="Unread" initial={false} exit={reduce ? { opacity: 0 } : { scale: 0, opacity: 0 }} transition={{ duration: 0.16 }} className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}</AnimatePresence>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
});
NotificationFeed.displayName = "NotificationFeed";

export { NotificationFeed };
