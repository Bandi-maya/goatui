"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LogLevel = "debug" | "info" | "warn" | "error";
export interface LogEntry { id: string; time: string; level: LogLevel; message: string }

export interface LogViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  entries: LogEntry[];
  /** Levels shown on first render. */
  defaultLevels?: LogLevel[];
}

const LEVELS: LogLevel[] = ["debug", "info", "warn", "error"];
const tone: Record<LogLevel, string> = { debug: "text-muted-foreground", info: "text-foreground", warn: "text-amber-500", error: "text-destructive" };

/** A log viewer with level chips (with counts), a search field that highlights matches, and a tail toggle that keeps the newest line in view. */
const LogViewer = React.forwardRef<HTMLDivElement, LogViewerProps>(({ entries, defaultLevels = LEVELS, className, ...props }, ref) => {
  const [levels, setLevels] = React.useState<Set<LogLevel>>(() => new Set(defaultLevels));
  const [q, setQ] = React.useState("");
  const [tail, setTail] = React.useState(true);
  const box = React.useRef<HTMLOListElement>(null);
  const shown = entries.filter((e) => levels.has(e.level) && e.message.toLowerCase().includes(q.toLowerCase()));
  React.useEffect(() => { if (tail) box.current?.scrollTo?.({ top: box.current.scrollHeight }); }, [tail, shown.length]);
  const hl = (m: string) => { if (!q) return m; const i = m.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? m : <>{m.slice(0, i)}<mark className="rounded bg-accent px-0.5 text-accent-foreground">{m.slice(i, i + q.length)}</mark>{m.slice(i + q.length)}</>; };
  return (
    <div ref={ref} className={cn("w-[36rem] max-w-full rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-2">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={levels.has(l)} onClick={() => setLevels((s) => { const n = new Set(s); n.has(l) ? n.delete(l) : n.add(l); return n; })} className={cn("inline-flex h-11 items-center gap-1.5 rounded-full border px-3 text-xs font-medium capitalize active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", levels.has(l) ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground [@media(hover:hover)]:hover:bg-muted")}>{l}<span className="tabular-nums opacity-70">{entries.filter((e) => e.level === l).length}</span></button>
        ))}
        <input type="search" aria-label="Search logs" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="button" aria-pressed={tail} onClick={() => setTail((t) => !t)} className={cn("inline-flex h-11 items-center rounded-full border px-3 text-xs font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", tail ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>Tail</button>
      </div>
      <ol ref={box} aria-label="Log lines" className="m-0 h-56 list-none overflow-auto p-2 font-mono text-xs leading-6">
        {shown.length === 0 && <li className="p-4 text-center text-muted-foreground">No lines match.</li>}
        {shown.map((e) => (
          <li key={e.id} className="flex gap-3 whitespace-nowrap px-2"><time className="shrink-0 tabular-nums text-muted-foreground">{e.time}</time><span className={cn("w-12 shrink-0 uppercase", tone[e.level])}>{e.level}</span><span className="text-foreground">{hl(e.message)}</span></li>
        ))}
      </ol>
    </div>
  );
});
LogViewer.displayName = "LogViewer";

export { LogViewer };
