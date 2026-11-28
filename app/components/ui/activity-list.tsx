"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, Cancel01Icon, Clock01Icon, Download01Icon } from "@hugeicons/core-free-icons";

export interface ActivityItem {
  id: string | number;
  actor: string;
  action: string;
  target?: string;
  time: string;
  kind?: "success" | "danger" | "pending" | "neutral";
}

export interface ActivityListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: ActivityItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ROW = { duration: 0.18, ease: EASE_OUT };

const KIND_STYLES: Record<string, { icon: typeof Tick01Icon; classes: string }> = {
  success: { icon: Tick01Icon, classes: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  danger: { icon: Cancel01Icon, classes: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  pending: { icon: Clock01Icon, classes: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  neutral: { icon: Download01Icon, classes: "bg-primary/10 text-primary" },
};

function defaultItems(): ActivityItem[] {
  return [
    { id: 1, actor: "Maya", action: "merged", target: "feat/theme-tokens", time: "2m ago", kind: "success" },
    { id: 2, actor: "Arjun", action: "commented on", target: "RangeCalendar a11y", time: "18m ago", kind: "neutral" },
    { id: 3, actor: "CI", action: "deploy failed on", target: "production", time: "42m ago", kind: "danger" },
    { id: 4, actor: "Maya", action: "queued build for", target: "release v1.4", time: "1h ago", kind: "pending" },
    { id: 5, actor: "Ravi", action: "downloaded", target: "tokens.json", time: "3h ago", kind: "neutral" },
  ];
}

const ActivityList = React.forwardRef<HTMLDivElement, ActivityListProps>(
  ({ className, items = defaultItems(), title = "Activity", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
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
        <div className="mb-2.5 sm:mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-muted-foreground">
            {items.length}
          </span>
        </div>
        <ul className="space-y-1">
          {items.map((item, i) => {
            const kind = KIND_STYLES[item.kind ?? "neutral"];
            return (
              <motion.li
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...ROW, delay: reduceMotion ? 0 : i * 0.04 }}
                className="flex items-start gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
              >
                <span
                  className={clsx(
                    "mt-0.5 flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full",
                    kind.classes
                  )}
                >
                  <HugeiconsIcon icon={kind.icon} size={13} strokeWidth={2} />
                </span>
                <span className="min-w-0 flex-1 text-xs sm:text-sm leading-snug text-foreground">
                  <span className="font-semibold">{item.actor}</span>{" "}
                  <span className="text-muted-foreground">{item.action}</span>{" "}
                  {item.target && <span className="font-medium break-words">{item.target}</span>}
                  <span className="mt-0.5 block text-[10px] text-muted-foreground tabular-nums sm:hidden">
                    {item.time}
                  </span>
                </span>
                <span className="hidden shrink-0 whitespace-nowrap pt-0.5 text-[11px] text-muted-foreground tabular-nums sm:block">
                  {item.time}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    );
  }
);
ActivityList.displayName = "ActivityList";

export default ActivityList;
