"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowUpIcon, ArrowDownIcon } from "../lib/icons";

export interface TrendingTopic {
  id: string;
  rank: number;
  topic: string;
  category: string;
  postsLabel: string;
  delta: number;
}

export interface TrendingTopicRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  topics?: TrendingTopic[];
  regionLabel?: string;
  onSelect?: (id: TrendingTopic["id"]) => void;
}

const DEFAULT_TOPICS: TrendingTopic[] = [
  { id: "tt-1", rank: 1, topic: "HyderabadRains", category: "Weather", postsLabel: "42.1k posts", delta: 3 },
  { id: "tt-2", rank: 2, topic: "ISRO Gaganyaan", category: "Science", postsLabel: "18.7k posts", delta: 1 },
  { id: "tt-3", rank: 3, topic: "IPL Auction", category: "Sports", postsLabel: "96.4k posts", delta: -2 },
];

const TrendingTopicRow = React.forwardRef<HTMLDivElement, TrendingTopicRowProps>(
  (
    { className, topics = DEFAULT_TOPICS, regionLabel = "Trending in India", onSelect, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">{regionLabel}</h3>
        <span className="text-[11px] text-muted-foreground">Live</span>
      </div>
      <ol className="mt-2 divide-y divide-dashed divide-border">
        {topics.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => onSelect?.(t.id)}
              className="flex w-full items-center gap-3 py-2.5 text-left transition-colors hover:bg-muted/60"
            >
              <span className="w-5 shrink-0 text-center font-serif text-base tabular-nums text-muted-foreground">
                {t.rank}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-foreground">{t.topic}</span>
                <span className="block text-[11px] text-muted-foreground">
                  {t.category} - <span className="tabular-nums">{t.postsLabel}</span>
                </span>
              </span>
              <span
                className={cn(
                  "flex shrink-0 items-center gap-0.5 text-[11px] tabular-nums",
                  t.delta > 0 ? "text-success" : t.delta < 0 ? "text-destructive" : "text-muted-foreground"
                )}
                aria-label={t.delta > 0 ? `Up ${t.delta}` : t.delta < 0 ? `Down ${-t.delta}` : "Unchanged"}
              >
                {t.delta > 0 ? (
                  <ArrowUpIcon className="h-3 w-3" aria-hidden />
                ) : t.delta < 0 ? (
                  <ArrowDownIcon className="h-3 w-3" aria-hidden />
                ) : null}
                {t.delta === 0 ? "-" : Math.abs(t.delta)}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
);
TrendingTopicRow.displayName = "TrendingTopicRow";

export { TrendingTopicRow };
