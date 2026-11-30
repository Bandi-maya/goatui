"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MoreIcon } from "../lib/nav-icons";
import { useOutsidePress } from "../lib/use-dismiss";
import type { TrailItem } from "./folder-tabs-trail";

export interface HistoryPillTrailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  /** Oldest first. The last entry is the current page. */
  items: readonly TrailItem[];
  /** Pills shown before older entries fold into the overflow drawer. */
  maxVisible?: number;
  onSelect?: (id: string) => void;
}

/** Recent history as pills. Older entries fold into a drawer behind a count button. */
const HistoryPillTrail = React.forwardRef<HTMLElement, HistoryPillTrailProps>(({ items, maxVisible = 3, onSelect, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const box = React.useRef<HTMLLIElement>(null);
  useOutsidePress(box, open, () => setOpen(false));
  const hiddenCount = Math.max(items.length - maxVisible, 0);
  const hidden = items.slice(0, hiddenCount);
  const shown = items.slice(hiddenCount);
  const pill = "inline-flex h-8 items-center rounded-full border px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <nav ref={ref} aria-label="Breadcrumb" className={cn("relative", className)} {...props}>
      <ol className="m-0 list-none p-0 flex flex-wrap items-center gap-1.5">
        {hiddenCount > 0 && (
          <li ref={box} className="relative">
            <button type="button" aria-expanded={open} aria-label={`${hiddenCount} earlier pages`} onClick={() => setOpen((o) => !o)} className={cn(pill, "gap-1 border-border bg-muted text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>
              <MoreIcon className="h-4 w-4" />
              <span className="text-xs tabular-nums">{hiddenCount}</span>
            </button>
            <AnimatePresence>
              {open && (
                <motion.ul
                  initial={reduce ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.16, ease: [0.32, 0.72, 0, 1] }}
                  className="absolute left-0 top-full z-20 mt-1 flex min-w-40 flex-col rounded-md border border-border bg-card p-1 shadow-md"
                >
                  {hidden.map((h) => (
                    <li key={h.id}>
                      <button type="button" onClick={() => { setOpen(false); onSelect?.(h.id); }} className="w-full rounded-sm px-2.5 py-2 text-left text-sm text-foreground [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {h.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        )}
        {shown.map((it, i) => {
          const current = i === shown.length - 1;
          return (
            <li key={it.id}>
              <button type="button" aria-current={current ? "page" : undefined} onClick={() => onSelect?.(it.id)} className={cn(pill, current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground [@media(hover:hover)]:hover:bg-muted")}>
                {it.label}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
HistoryPillTrail.displayName = "HistoryPillTrail";

export { HistoryPillTrail };
