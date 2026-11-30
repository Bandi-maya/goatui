"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConsoleEntry { id: string; type: "log" | "warn" | "error"; text: string; count?: number }

export interface ConsolePanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClear"> {
  entries: ConsoleEntry[];
  /** Called when Clear is pressed. When omitted, Clear hides entries locally. */
  onClear?: () => void;
}

const row: Record<ConsoleEntry["type"], string> = { log: "text-foreground", warn: "bg-amber-500/10 text-amber-500", error: "bg-destructive/10 text-destructive" };

/** A browser-style console: entries grouped by type with repeat counters, a type filter, and Clear. */
const ConsolePanel = React.forwardRef<HTMLDivElement, ConsolePanelProps>(({ entries, onClear, className, ...props }, ref) => {
  const [filter, setFilter] = React.useState<"all" | ConsoleEntry["type"]>("all");
  const [cleared, setCleared] = React.useState(0);
  const live = entries.slice(cleared);
  const shown = live.filter((e) => filter === "all" || e.type === filter);
  return (
    <div ref={ref} className={cn("w-[34rem] max-w-full overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      <div role="toolbar" aria-label="Console filter" className="flex flex-wrap items-center gap-1 border-b border-border p-2">
        {(["all", "log", "warn", "error"] as const).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={cn("inline-flex h-11 items-center rounded-full px-4 text-xs font-medium capitalize active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted")}>{f}{f !== "all" && <span className="ml-1.5 tabular-nums opacity-70">{live.filter((e) => e.type === f).length}</span>}</button>
        ))}
        <button type="button" onClick={() => { onClear ? onClear() : setCleared(entries.length); }} className="ml-auto inline-flex h-11 items-center rounded-full px-4 text-xs font-medium text-muted-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button>
      </div>
      <ul aria-label="Console output" className="m-0 max-h-56 list-none overflow-auto p-0 font-mono text-xs">
        {shown.length === 0 && <li className="p-4 text-center text-muted-foreground">Console is empty.</li>}
        {shown.map((e) => (
          <li key={e.id} className={cn("flex items-start gap-2 border-b border-border/60 px-3 py-1.5 leading-5", row[e.type])}>
            {(e.count ?? 1) > 1 && <span className="mt-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] tabular-nums text-primary-foreground">{e.count}</span>}
            <span className="min-w-0 break-words">{e.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
ConsolePanel.displayName = "ConsolePanel";

export { ConsolePanel };
