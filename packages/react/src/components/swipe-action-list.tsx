"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SwipeRow {
  id: string;
  title: string;
  subtitle?: string;
}

export interface SwipeActionListProps extends React.HTMLAttributes<HTMLUListElement> {
  rows: readonly SwipeRow[];
  /** Label of the revealed action. */
  actionLabel?: string;
  onAction?: (id: string) => void;
  /** Distance in px the row slides to reveal the action. */
  reveal?: number;
}

/** Rows that slide left to reveal an action. A Delete-style button also appears on focus, so keyboard users are never blocked. */
const SwipeActionList = React.forwardRef<HTMLUListElement, SwipeActionListProps>(({ rows, actionLabel = "Archive", onAction, reveal = 88, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState<string | null>(null);
  return (
    <ul ref={ref} className={cn("divide-y divide-border overflow-hidden rounded-md border border-border", className)} {...props}>
      {rows.map((r) => (
        <li key={r.id} className="relative bg-muted">
          <button type="button" tabIndex={open === r.id ? 0 : -1} onClick={() => { onAction?.(r.id); setOpen(null); }} style={{ width: reveal }} className="absolute inset-y-0 right-0 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">{actionLabel}</button>
          <motion.div drag={reduce ? false : "x"} dragConstraints={{ left: -reveal, right: 0 }} dragElastic={0.1} animate={{ x: open === r.id ? -reveal : 0 }} transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }} onDragEnd={(_, i) => setOpen(i.offset.x < -reveal / 2 ? r.id : null)} className="relative flex min-h-14 items-center gap-2 bg-card px-3 py-2">
            <button type="button" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)} className="min-w-0 flex-1 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="block truncate text-sm font-medium text-foreground">{r.title}</span>
              {r.subtitle && <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>}
            </button>
          </motion.div>
        </li>
      ))}
    </ul>
  );
});
SwipeActionList.displayName = "SwipeActionList";

export { SwipeActionList };
