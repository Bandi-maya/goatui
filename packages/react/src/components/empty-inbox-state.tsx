"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, InboxIcon } from "../lib/icons";

export interface InboxStat {
  id: string;
  label: string;
  value: string;
}

export interface EmptyInboxStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  stats?: InboxStat[];
  actionLabel?: string;
  onAction?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_STATS: InboxStat[] = [
  { id: "cleared", label: "cleared today", value: "12" },
  { id: "streak", label: "day streak", value: "4" },
];

const EmptyInboxState = React.forwardRef<HTMLDivElement, EmptyInboxStateProps>(
  ({
    title = "Inbox zero",
    description = "Everything is handled. New messages will land here.",
    stats = DEFAULT_STATS,
    actionLabel,
    onAction,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-sm", className)} {...props}>
        <motion.div
          initial={reduce ? false : { y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="relative"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-muted text-muted-foreground">
            <InboxIcon className="h-7 w-7" />
          </span>
          <motion.span
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : 0.15 }}
            className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-success text-card"
          >
            <CheckIcon className="h-3 w-3" />
          </motion.span>
        </motion.div>
        <p className="mt-4 font-semibold tracking-tight">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        {stats.length ? (
          <div className="mt-5 flex divide-x divide-border rounded-xl border border-border">
            {stats.map((s) => (
              <div key={s.id} className="px-4 py-2">
                <p className="text-lg font-bold tabular-nums">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        ) : null}
        {actionLabel ? (
          <button type="button" onClick={onAction} className="mt-5 text-sm font-medium text-primary hover:underline">
            {actionLabel}
          </button>
        ) : null}
      </div>
    );
  }
);
EmptyInboxState.displayName = "EmptyInboxState";

export { EmptyInboxState };
