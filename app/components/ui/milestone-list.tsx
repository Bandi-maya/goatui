"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export type MilestoneStatus = "done" | "current" | "upcoming";

export interface Milestone {
  id: string | number;
  title: string;
  date: string;
  status: MilestoneStatus;
  detail?: string;
}

export interface MilestoneListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: Milestone[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel, honor reduced motion.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ITEM = { duration: 0.15, ease: EASE_OUT };

function defaultItems(): Milestone[] {
  return [
    { id: 1, title: "Tokens", date: "Nov 3", status: "done", detail: "Theme variables, type scale and radii shipped." },
    { id: 2, title: "Tables", date: "Nov 10", status: "done", detail: "Pricing, sticky and expandable tables." },
    { id: 3, title: "Calendars", date: "Nov 24", status: "done", detail: "Range, event, week and year calendars." },
    { id: 4, title: "Timelines", date: "Dec 1", status: "current", detail: "Horizontal, roadmap and stepped timelines in review." },
    { id: 5, title: "Pickers", date: "Dec 8", status: "upcoming", detail: "Date-time picker a11y pass and keyboard nav." },
    { id: 6, title: "Launch", date: "Dec 15", status: "upcoming", detail: "Docs, examples and registry freeze." },
  ];
}

const STATUS_LABEL: Record<MilestoneStatus, string> = {
  done: "Done",
  current: "Now",
  upcoming: "Next",
};

const MilestoneList = React.forwardRef<HTMLDivElement, MilestoneListProps>(
  ({ className, items = defaultItems(), title = "Milestones", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [openId, setOpenId] = React.useState<Milestone["id"] | null>(null);
    const doneCount = items.filter((i) => i.status === "done").length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-1.5 flex items-baseline justify-between gap-2">
          <h3 className="min-w-0 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="shrink-0 text-[10px] sm:text-[11px] font-semibold text-muted-foreground tabular-nums">
            {doneCount}/{items.length}
          </span>
        </div>

        {/* Progress track */}
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          />
        </div>

        <ul className="space-y-1">
          {items.map((m) => {
            const open = openId === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : m.id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-1.5 sm:gap-2 rounded-lg px-2 py-1.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={clsx(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px]",
                      m.status === "done"
                        ? "border-primary bg-primary text-primary-foreground"
                        : m.status === "current"
                          ? "border-primary text-primary"
                          : "border-border text-muted-foreground"
                    )}
                  >
                    {m.status === "done" ? (
                      <HugeiconsIcon icon={Tick01Icon} className="h-3 w-3" />
                    ) : m.status === "current" ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    ) : null}
                  </span>
                  <span
                    className={clsx(
                      "min-w-0 flex-1 overflow-hidden text-[11px] sm:text-sm font-semibold leading-tight",
                      m.status === "upcoming" ? "text-muted-foreground" : "text-foreground"
                    )}
                  >
                    {m.title}
                  </span>
                  <span className="hidden shrink-0 text-[11px] font-medium text-muted-foreground tabular-nums sm:inline">
                    {m.date}
                  </span>
                  <span
                    className={clsx(
                      "shrink-0 rounded-full px-1.5 py-px text-[9px] sm:text-[10px] font-semibold",
                      m.status === "done"
                        ? "bg-primary/10 text-primary"
                        : m.status === "current"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {STATUS_LABEL[m.status]}
                  </span>
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    className={clsx("hidden h-3 w-3 shrink-0 text-muted-foreground transition-transform duration-150 sm:block", open && "rotate-180")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && m.detail && (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={ITEM}
                      className="overflow-hidden"
                    >
                      <p className="ml-9 mr-2 mt-0.5 mb-1 text-[11px] sm:text-xs leading-relaxed text-muted-foreground">
                        {m.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
MilestoneList.displayName = "MilestoneList";

export default MilestoneList;
