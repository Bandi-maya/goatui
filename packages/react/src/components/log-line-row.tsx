"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LogLineLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

export interface LogLineRowProps extends React.HTMLAttributes<HTMLDivElement> {
  timestamp?: string;
  level?: LogLineLevel;
  message?: string;
  /** Source label after the level, e.g. "api". */
  source?: string;
}

const LVL: Record<LogLineLevel, string> = {
  INFO: "text-success",
  WARN: "text-warning",
  ERROR: "text-destructive",
  DEBUG: "text-muted-foreground",
};

/** A single log line: level word, timestamp and message. */
export const LogLineRow = React.forwardRef<HTMLDivElement, LogLineRowProps>(function LogLineRow(
  { className, timestamp = "09:03:19", level = "ERROR", message = "render timeout: /templates/hero-3 (502)", source, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-baseline gap-3 px-2 py-1 font-mono text-[12px]", className)} {...props}>
      <time className="shrink-0 tabular-nums text-muted-foreground">{timestamp}</time>
      <span className={cn("w-12 shrink-0 font-bold", LVL[level])}>{level}</span>
      {source && <span className="shrink-0 text-muted-foreground">[{source}]</span>}
      <span className="min-w-0 flex-1 break-words text-foreground">{message}</span>
    </div>
  );
});
