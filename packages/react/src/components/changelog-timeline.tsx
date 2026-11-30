"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TpArrowDown } from "./timeline-shared";

export type ChangelogTimelineKind = "new" | "fix" | "change";

export interface ChangelogTimelineEntry {
  version: string;
  date: string;
  title: string;
  changes: { kind: ChangelogTimelineKind; text: string }[];
}

export interface ChangelogTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: ChangelogTimelineEntry[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ENTRIES: ChangelogTimelineEntry[] = [
  {
    version: "v2.4",
    date: "Nov 24",
    title: "Faster tables",
    changes: [
      { kind: "new", text: "Pinned columns" },
      { kind: "fix", text: "Sort arrow fixed" },
      { kind: "change", text: "Rows are now 44px" },
    ],
  },
  {
    version: "v2.3",
    date: "Nov 10",
    title: "Calendar polish",
    changes: [
      { kind: "new", text: "Week strip, event dots" },
      { kind: "fix", text: "Today chip fixed" },
    ],
  },
  {
    version: "v2.2",
    date: "Oct 27",
    title: "Date pickers",
    changes: [
      { kind: "new", text: "Month, range pickers" },
      { kind: "change", text: "Chevron icons" },
    ],
  },
];

const KIND: Record<ChangelogTimelineKind, { label: string; cls: string }> = {
  new: { label: "New", cls: "border-primary/40 bg-primary/10 text-primary" },
  fix: { label: "Fix", cls: "border-border bg-muted text-foreground" },
  change: { label: "Change", cls: "border-border bg-card text-muted-foreground" },
};

const ChangelogTimeline = React.forwardRef<HTMLDivElement, ChangelogTimelineProps>(
  ({ className, entries = DEFAULT_ENTRIES, title = "What's new", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState<string | null>(entries[0]?.version ?? null);

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>

        <ol className="mt-3">
          {entries.map((e, i) => {
            const isOpen = open === e.version;
            const last = i === entries.length - 1;
            return (
              <li key={e.version} className="relative flex gap-2.5 sm:gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 transition-colors duration-150",
                      isOpen ? "border-primary bg-primary" : "border-border bg-card"
                    )}
                  />
                  {!last && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className={cn("min-w-0 flex-1", !last && "pb-3")}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : e.version)}
                    className="flex w-full items-center justify-between gap-2 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-bold tabular-nums text-foreground">{e.version}</span>
                        <span className="text-[10px] sm:text-[11px] text-muted-foreground">{e.date}</span>
                      </span>
                      <span className="block truncate text-[11px] sm:text-xs font-medium text-foreground">{e.title}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
                      className="shrink-0 text-muted-foreground"
                    >
                      <TpArrowDown size={14} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        {e.changes.map((c, j) => (
                          <li key={j} className="mt-1.5 flex flex-col items-start gap-0.5 first:mt-2 sm:flex-row sm:items-center sm:gap-2">
                            <span
                              className={cn(
                                "whitespace-nowrap rounded-full border px-1.5 py-px text-[9px] sm:text-[10px] font-semibold",
                                KIND[c.kind].cls
                              )}
                            >
                              {KIND[c.kind].label}
                            </span>
                            <span className="text-[11px] sm:text-xs leading-snug text-muted-foreground">{c.text}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
ChangelogTimeline.displayName = "ChangelogTimeline";

export { ChangelogTimeline };
export default ChangelogTimeline;
