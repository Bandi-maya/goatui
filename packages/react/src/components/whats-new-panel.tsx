"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SparklesIcon } from "../lib/icons";

export interface WhatsNewItem {
  id: string;
  kind?: "new" | "improved" | "fixed";
  title: string;
  read?: boolean;
}

export interface WhatsNewRelease {
  id: string;
  version: string;
  dateLabel: string;
  items: WhatsNewItem[];
}

export interface WhatsNewPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  releases?: WhatsNewRelease[];
  onOpenItem?: (id: string) => void;
  onMarkAllRead?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const KIND_STYLES: Record<string, string> = {
  new: "bg-primary/10 text-primary",
  improved: "bg-success/15 text-success",
  fixed: "bg-muted text-muted-foreground",
};

const DEFAULT_RELEASES: WhatsNewRelease[] = [
  {
    id: "r24",
    version: "2.4",
    dateLabel: "Nov 26",
    items: [
      { id: "i1", kind: "new", title: "Sections for boards" },
      { id: "i2", kind: "improved", title: "Twice-as-fast page loads" },
    ],
  },
  {
    id: "r23",
    version: "2.3",
    dateLabel: "Nov 12",
    items: [{ id: "i3", kind: "fixed", title: "PDF export pagination", read: true }],
  },
];

const WhatsNewPanel = React.forwardRef<HTMLDivElement, WhatsNewPanelProps>(
  ({ releases = DEFAULT_RELEASES, onOpenItem, onMarkAllRead, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [readIds, setReadIds] = React.useState<ReadonlySet<string>>(() => new Set(releases.flatMap((r) => r.items.filter((i) => i.read).map((i) => i.id))));
    const unread = releases.flatMap((r) => r.items).filter((i) => !readIds.has(i.id)).length;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <SparklesIcon className="h-4 w-4 text-primary" />
          <p className="font-semibold tracking-tight">What&#8217;s new</p>
          {unread ? <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary tabular-nums">{unread} new</span> : null}
          <button
            type="button"
            onClick={() => {
              setReadIds(new Set(releases.flatMap((r) => r.items.map((i) => i.id))));
              onMarkAllRead?.();
            }}
            className="ml-auto text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Mark all read
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-4">
          {releases.map((r) => (
            <section key={r.id} className="mb-4 last:mb-0">
              <div className="flex items-baseline gap-2">
                <p className="text-xs font-semibold">v{r.version}</p>
                <p className="text-[11px] text-muted-foreground">{r.dateLabel}</p>
              </div>
              <ul className="mt-2 grid gap-1.5">
                {r.items.map((item, i) => {
                  const isRead = readIds.has(item.id);
                  return (
                    <motion.li
                      key={item.id}
                      initial={reduce ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.04 }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setReadIds((prev) => new Set(prev).add(item.id));
                          onOpenItem?.(item.id);
                        }}
                        className={cn("flex w-full items-center gap-2 rounded-xl border border-border px-3 py-2 text-left text-sm hover:bg-muted/40", isRead && "opacity-60")}
                      >
                        <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide", KIND_STYLES[item.kind ?? "new"])}>
                          {item.kind ?? "new"}
                        </span>
                        <span className="min-w-0 flex-1 truncate">{item.title}</span>
                        {!isRead ? <span aria-label="Unread" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> : null}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    );
  }
);
WhatsNewPanel.displayName = "WhatsNewPanel";

export { WhatsNewPanel };
