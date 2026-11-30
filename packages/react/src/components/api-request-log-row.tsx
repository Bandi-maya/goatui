"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ApiRequestLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  status: number;
  durationMs?: number;
  time?: string;
}

const tone = (s: number) => (s >= 500 ? "text-destructive" : s >= 400 ? "text-warning" : s >= 300 ? "text-muted-foreground" : "text-success");
const word = (s: number) => (s >= 500 ? "server error" : s >= 400 ? "client error" : s >= 300 ? "redirect" : "success");

/** One request in a log. The status code is paired with a word, not only a colour. */
const ApiRequestLogRow = React.forwardRef<HTMLDivElement, ApiRequestLogRowProps>(({ method, path, status, durationMs, time, className, ...props }, ref) => (
  <div ref={ref} aria-label={`${method} ${path}, status ${status} ${word(status)}${durationMs !== undefined ? `, ${durationMs} ms` : ""}`} role="group" className={cn("flex w-full max-w-[640px] items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 font-mono text-xs text-card-foreground", className)} {...props}>
    <span aria-hidden="true" className="w-14 shrink-0 font-bold">{method}</span>
    <span aria-hidden="true" className="min-w-0 flex-1 truncate">{path}</span>
    <span aria-hidden="true" className={cn("shrink-0 font-bold tabular-nums", tone(status))}>{status} {word(status)}</span>
    {durationMs !== undefined ? <span aria-hidden="true" className="w-14 shrink-0 text-right tabular-nums text-muted-foreground">{durationMs} ms</span> : null}
    {time ? <span aria-hidden="true" className="hidden shrink-0 text-muted-foreground sm:inline">{time}</span> : null}
  </div>
));
ApiRequestLogRow.displayName = "ApiRequestLogRow";

export { ApiRequestLogRow };
