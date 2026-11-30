"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ThumbsDownIcon, ThumbsUpIcon, MinusIcon } from "../lib/icons";

export type Sentiment = "bullish" | "neutral" | "bearish";

export interface NewsSentimentChipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFilter" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  counts?: Record<Sentiment, number>;
  sourceLabel?: string;
  onFilter?: (sentiment: Sentiment | null) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const META: { id: Sentiment; label: string }[] = [
  { id: "bullish", label: "Bullish" },
  { id: "neutral", label: "Neutral" },
  { id: "bearish", label: "Bearish" },
];

const NewsSentimentChipRow = React.forwardRef<HTMLDivElement, NewsSentimentChipRowProps>(
  ({ counts = { bullish: 62, neutral: 25, bearish: 13 }, sourceLabel = "128 headlines today", onFilter, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [selected, setSelected] = React.useState<Sentiment | null>(null);

    const pick = (id: Sentiment) => {
      const next = selected === id ? null : id;
      setSelected(next);
      onFilter?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="News sentiment filter">
          {META.map((meta) => {
            const isActive = selected === meta.id;
            const tone = meta.id === "bullish" ? "text-success" : meta.id === "bearish" ? "text-destructive" : "text-muted-foreground";
            return (
              <motion.button
                key={meta.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                whileTap={reduce ? undefined : { scale: 0.94 }}
                onClick={() => pick(meta.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors",
                  isActive ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/40"
                )}
              >
                {meta.id === "bullish" && <ThumbsUpIcon className={cn("h-3.5 w-3.5", tone)} />}
                {meta.id === "neutral" && <MinusIcon className={cn("h-3.5 w-3.5", tone)} />}
                {meta.id === "bearish" && <ThumbsDownIcon className={cn("h-3.5 w-3.5", tone)} />}
                {meta.label}
                <span className={cn("rounded-full px-1.5 text-[10px] font-bold tabular-nums", isActive ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>
                  {counts[meta.id]}
                </span>
              </motion.button>
            );
          })}
        </div>
        <span className="mt-2 block text-[10px] text-muted-foreground">{selected ? `Showing ${selected} news` : sourceLabel}</span>
      </div>
    );
  }
);
NewsSentimentChipRow.displayName = "NewsSentimentChipRow";

export { NewsSentimentChipRow };
