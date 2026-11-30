"use client";

import * as React from "react";
import { toneBg, card, type Tone } from "../lib/status-kit";
import { cn } from "../lib/utils";

export type IncidentStage = "investigating" | "identified" | "monitoring" | "resolved";

export interface IncidentUpdate {
  id: string;
  stage: IncidentStage;
  time: string;
  message: string;
}

export interface IncidentTimelineProps {
  title: string;
  /** Updates, newest first. */
  updates: readonly IncidentUpdate[];
  className?: string;
}

const tone: Record<IncidentStage, Tone> = { investigating: "bad", identified: "warn", monitoring: "info", resolved: "ok" };
const word: Record<IncidentStage, string> = { investigating: "Investigating", identified: "Identified", monitoring: "Monitoring", resolved: "Resolved" };

/** Incident with its updates in order. The latest stage shows in the heading; each update names its stage in words. */
function IncidentTimeline({ title, updates, className }: IncidentTimelineProps) {
  const latest = updates[0];
  return (
    <section aria-label={`Incident: ${title}`} className={cn(card, "w-full max-w-lg", className)}>
      <header className="flex items-start justify-between gap-2"><h3 className="text-base font-semibold">{title}</h3>{latest && <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs font-semibold">{word[latest.stage]}</span>}</header>
      <ol className="mt-3 space-y-3 border-l border-border pl-4">
        {updates.map((u) => (
          <li key={u.id} className="relative">
            <span aria-hidden="true" className={cn("absolute top-1.5 -left-[1.3rem] size-2.5 rounded-full", toneBg[tone[u.stage]])} />
            <p className="text-sm"><strong>{word[u.stage]}</strong> <time className="text-xs text-muted-foreground">{u.time}</time></p>
            <p className="text-sm text-muted-foreground">{u.message}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export { IncidentTimeline };
