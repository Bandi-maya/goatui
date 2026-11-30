"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type Confidence = "low" | "ok" | "high";

export interface TopicConfidence {
  topic: string;
  level: Confidence;
}

export interface TopicConfidenceChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  topics?: TopicConfidence[];
  onLevelChange?: (topic: string, level: Confidence) => void;
}

const LEVEL_META: Record<Confidence, { label: string; tone: string }> = {
  low: { label: "shaky", tone: "border-destructive/40 bg-destructive/10 text-destructive" },
  ok: { label: "getting there", tone: "border-warning/40 bg-warning/10 text-warning" },
  high: { label: "solid", tone: "border-success/40 bg-success/10 text-success" },
};

const NEXT: Record<Confidence, Confidence> = { low: "ok", ok: "high", high: "low" };

const DEMO: TopicConfidence[] = [
  { topic: "Integration by parts", level: "low" },
  { topic: "Series convergence", level: "ok" },
  { topic: "Vectors in 3D", level: "high" },
];

/** Topic confidence chips: tap a topic to cycle shaky, getting there, solid. */
export const TopicConfidenceChips = React.forwardRef<HTMLDivElement, TopicConfidenceChipsProps>(function TopicConfidenceChips(
  { className, topics = DEMO, onLevelChange, ...props }, ref
) {
  const [levels, setLevels] = React.useState(() => Object.fromEntries(topics.map((t) => [t.topic, t.level])));
  const cycle = (topic: string) => {
    const next = NEXT[(levels[topic] as Confidence) ?? "low"];
    setLevels((s) => ({ ...s, [topic]: next }));
    onLevelChange?.(topic, next);
  };
  return (
    <div ref={ref} className={cn("flex w-full flex-wrap gap-1.5", className)} role="group" aria-label="Topic confidence" {...props}>
      {topics.map((t) => {
        const level = (levels[t.topic] as Confidence) ?? t.level;
        const meta = LEVEL_META[level];
        return (
          <button
            key={t.topic}
            type="button"
            onClick={() => cycle(t.topic)}
            aria-label={`${t.topic}: ${meta.label}. Activate to change`}
            className={cn("rounded-full border px-3 py-1.5 text-xs transition-colors duration-150 ease-out motion-reduce:transition-none", meta.tone, FOCUS_RING)}
          >
            <span className="break-words font-medium">{t.topic}</span>
            <span className="ml-1.5 opacity-75">{meta.label}</span>
          </button>
        );
      })}
    </div>
  );
});
