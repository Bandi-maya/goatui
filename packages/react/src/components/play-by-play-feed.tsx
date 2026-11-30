"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlayKind = "goal" | "card" | "sub" | "chance" | "info";
export interface PlayEvent { id: string; minute: string; kind: PlayKind; text: string; team?: string }
export interface PlayByPlayFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  events: readonly PlayEvent[];
  /** Filter to these kinds. Empty shows all. */
  kinds?: readonly PlayKind[];
}

const LABEL: Record<PlayKind, string> = { goal: "Goal", card: "Card", sub: "Sub", chance: "Chance", info: "Info" };

/** Commentary feed, newest first. Each entry has a minute and a kind word, and goals are boxed. Filter chips narrow by kind. */
const PlayByPlayFeed = React.forwardRef<HTMLDivElement, PlayByPlayFeedProps>(({ events, kinds, className, ...props }, ref) => {
  const present = Array.from(new Set(events.map((e) => e.kind)));
  const [sel, setSel] = React.useState<readonly PlayKind[]>(kinds ?? []);
  const rows = [...events].reverse().filter((e) => !sel.length || sel.includes(e.kind));
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex flex-wrap gap-1.5 border-b border-border p-2">{present.map((k) => { const on = sel.includes(k); return <button key={k} type="button" aria-pressed={on} onClick={() => setSel(on ? sel.filter((x) => x !== k) : [...sel, k])} className={cn("h-8 rounded-md border px-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground")}>{LABEL[k]}</button>; })}</div>
      <ol aria-live="polite">{rows.map((e) => (
        <li key={e.id} className={cn("flex gap-3 border-b border-border px-3 py-2 last:border-b-0", e.kind === "goal" && "bg-muted")}>
          <span className="w-10 shrink-0 text-sm font-medium tabular-nums text-foreground">{e.minute}</span>
          <span className="min-w-0 flex-1"><span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{LABEL[e.kind]}{e.team ? ` · ${e.team}` : ""}</span><span className="block text-sm text-foreground">{e.text}</span></span>
        </li>))}</ol>
    </div>
  );
});
PlayByPlayFeed.displayName = "PlayByPlayFeed";

export { PlayByPlayFeed };
