"use client";

import * as React from "react";
import { toneBg, toneText, type Tone } from "../lib/status-kit";
import { cn } from "../lib/utils";

export type ServiceState = "operational" | "degraded" | "outage" | "maintenance";

const map: Record<ServiceState, { tone: Tone; word: string }> = { operational: { tone: "ok", word: "Operational" }, degraded: { tone: "warn", word: "Degraded" }, outage: { tone: "bad", word: "Outage" }, maintenance: { tone: "info", word: "Maintenance" } };

export interface ServiceStatusRowProps {
  name: string;
  state: ServiceState;
  /** Uptime over the period shown, as a percent. */
  uptime?: number;
  /** Daily states for the last days, oldest first. */
  history?: readonly ServiceState[];
  className?: string;
}

/** One row of a system status page: name, state word, uptime and a strip of recent days. */
function ServiceStatusRow({ name, state, uptime, history = [], className }: ServiceStatusRowProps) {
  const s = map[state];
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-border bg-card px-4 py-3 text-card-foreground", className)}>
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{name}</span>
      {history.length > 0 && <ul aria-label={`${name} last ${history.length} days`} className="flex gap-0.5">{history.map((h, i) => <li key={i} title={map[h].word} aria-label={map[h].word} className={cn("h-5 w-1.5 rounded-sm", toneBg[map[h].tone])} />)}</ul>}
      {uptime !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{uptime}% uptime</span>}
      <span className={cn("flex items-center gap-1 text-sm font-semibold", toneText[s.tone])}><span aria-hidden="true" className={cn("size-2 rounded-full", toneBg[s.tone])} />{s.word}</span>
    </div>
  );
}

export { ServiceStatusRow };
