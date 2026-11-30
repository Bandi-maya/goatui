"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

export type ChangeKind = "added" | "fixed" | "changed" | "removed";

export interface ChangelogEntry {
  version: string;
  date: string;
  /** Short headline for the release. */
  summary?: string;
  changes: readonly { kind: ChangeKind; text: string }[];
}

export interface ChangelogListProps extends React.HTMLAttributes<HTMLOListElement> {
  entries: readonly ChangelogEntry[];
  /** How many entries start open, newest first. */
  openCount?: number;
}

const KIND: Record<ChangeKind, string> = {
  added: "bg-primary text-primary-foreground",
  fixed: "bg-accent text-accent-foreground",
  changed: "bg-muted text-foreground",
  removed: "border border-border bg-background text-muted-foreground",
};

/** Release notes. Each version is a collapsible block of changes tagged added, fixed, changed or removed. */
const ChangelogList = React.forwardRef<HTMLOListElement, ChangelogListProps>(({ entries, openCount = 1, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState<ReadonlySet<string>>(new Set(entries.slice(0, openCount).map((e) => e.version)));
  const toggle = (v: string) => setOpen((s) => { const n = new Set(s); if (n.has(v)) n.delete(v); else n.add(v); return n; });
  return (
    <ol ref={ref} className={cn("flex flex-col gap-2", className)} {...props}>
      {entries.map((e) => {
        const isOpen = open.has(e.version);
        return (
          <li key={e.version} className="rounded-md border border-border bg-card">
            <button type="button" aria-expanded={isOpen} onClick={() => toggle(e.version)} className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="font-mono text-sm font-semibold text-foreground">{e.version}</span>
              <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{e.summary}</span>
              <time className="shrink-0 text-xs tabular-nums text-muted-foreground">{e.date}</time>
              <ChevronDownIcon className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }} className="overflow-hidden">
                  <div className="flex flex-col gap-2 border-t border-border px-3 py-3">
                    {e.changes.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <span className={cn("mt-0.5 w-16 shrink-0 rounded-sm px-1.5 py-0.5 text-center text-[11px] font-medium capitalize", KIND[c.kind])}>{c.kind}</span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </div>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
});
ChangelogList.displayName = "ChangelogList";

export { ChangelogList };
