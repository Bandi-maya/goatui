"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

export interface LogEntry {
  time: string;
  level: LogLevel;
  message: string;
}

export interface LogStreamTableProps extends React.HTMLAttributes<HTMLDivElement> {
  logs?: LogEntry[];
  /** Title in the window bar. */
  title?: string;
  /** Prompt line at the bottom; default "$". */
  prompt?: string;
}

const LVL_CLS: Record<LogLevel, string> = {
  INFO: "text-success",
  WARN: "text-warning",
  ERROR: "text-destructive",
  DEBUG: "text-muted-foreground",
};

const DEMO_LOGS: LogEntry[] = [
  { time: "09:02:11", level: "INFO", message: "GET /api/components 200 12ms" },
  { time: "09:02:14", level: "DEBUG", message: "cache hit: registry@v31" },
  { time: "09:02:31", level: "INFO", message: "POST /api/preview 201 88ms" },
  { time: "09:03:02", level: "WARN", message: "rate-limit 82% for key pk_…9fd2" },
  { time: "09:03:19", level: "ERROR", message: "render timeout: /templates/hero-3 (502)" },
  { time: "09:03:20", level: "INFO", message: "retry queued, attempt 1/3" },
];

/** Terminal-style log stream with level tones and a blinking caret. */
const LogStreamTable = React.forwardRef<HTMLDivElement, LogStreamTableProps>(
  ({ logs = DEMO_LOGS, title = "tail -f /var/log/goatui.log", prompt = "$", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("w-full overflow-hidden rounded-xl border border-border bg-sidebar text-sidebar-foreground", className)}
      {...props}
    >
      <div className="flex items-center gap-1.5 border-b border-border/40 px-3 py-2">
        <i className="size-2.5 rounded-full bg-destructive/70" />
        <i className="size-2.5 rounded-full bg-warning/70" />
        <i className="size-2.5 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      <table className="w-full border-collapse text-left font-mono text-[12px]">
        <tbody>
          {logs.map((l) => (
            <tr key={l.time + l.message}>
              <td className="w-24 px-3 py-1.5 tabular-nums text-muted-foreground">{l.time}</td>
              <td className="w-20 px-3 py-1.5">
                <span className={cn("font-bold", LVL_CLS[l.level])}>{l.level}</span>
              </td>
              <td className="px-3 py-1.5">{l.message}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={3} className="border-t border-border/40 px-3 py-1.5 text-success">
              {prompt} <span className="inline-block h-3.5 w-1.5 animate-pulse bg-success align-middle motion-reduce:animate-none" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
);
LogStreamTable.displayName = "LogStreamTable";

export { LogStreamTable };
