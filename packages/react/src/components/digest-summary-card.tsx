"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ArrowDownLeftIcon, ArrowUpRightIcon, ChevronRightIcon } from "../lib/icons";

export interface DigestMetric {
  id: string;
  label: string;
  value: string;
  deltaPct?: number;
}

export interface DigestHighlight {
  id: string;
  title: string;
  meta: string;
}

export interface DigestSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  periodLabel?: string;
  metrics?: DigestMetric[];
  highlights?: DigestHighlight[];
  viewAllLabel?: string;
  onViewAll?: () => void;
  onOpenHighlight?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_METRICS: DigestMetric[] = [
  { id: "mentions", label: "Mentions", value: "14", deltaPct: 27 },
  { id: "comments", label: "Comments", value: "32", deltaPct: -8 },
  { id: "invites", label: "Invites", value: "3" },
];

const DEFAULT_HIGHLIGHTS: DigestHighlight[] = [
  { id: "h1", title: "Meera needs your review on onboarding copy", meta: "Mention - 2h ago" },
  { id: "h2", title: "Launch checklist moved to In progress", meta: "Update - 4h ago" },
];

const DigestSummaryCard = React.forwardRef<HTMLDivElement, DigestSummaryCardProps>(
  ({
    periodLabel = "Your week in review",
    metrics = DEFAULT_METRICS,
    highlights = DEFAULT_HIGHLIGHTS,
    viewAllLabel = "View all activity",
    onViewAll,
    onOpenHighlight,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="border-b border-border px-5 py-4">
          <p className="font-semibold tracking-tight">{periodLabel}</p>
          <div className="mt-3 grid grid-cols-3 divide-x divide-border rounded-xl border border-border">
            {metrics.map((m, i) => (
              <motion.div
                key={m.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.05 }}
                className="px-3 py-2.5"
              >
                <p className="text-lg font-bold tabular-nums">{m.value}</p>
                <p className="text-[11px] text-muted-foreground">{m.label}</p>
                {typeof m.deltaPct === "number" ? (
                  <p className={cn("mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-medium tabular-nums", m.deltaPct >= 0 ? "text-success" : "text-destructive")}>
                    {m.deltaPct >= 0 ? <ArrowUpRightIcon className="h-3 w-3" /> : <ArrowDownLeftIcon className="h-3 w-3" />}
                    {Math.abs(m.deltaPct)}%
                  </p>
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-border">
          {highlights.map((h) => (
            <li key={h.id}>
              <button type="button" onClick={() => onOpenHighlight?.(h.id)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-muted/30">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{h.title}</span>
                  <span className="text-[11px] text-muted-foreground">{h.meta}</span>
                </span>
                <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onViewAll} className="block w-full border-t border-border px-5 py-3 text-center text-sm font-medium text-primary hover:bg-muted/30">
          {viewAllLabel}
        </button>
      </div>
    );
  }
);
DigestSummaryCard.displayName = "DigestSummaryCard";

export { DigestSummaryCard };
