"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StatusCodeItem { code: number; meaning: string; description?: string }

export interface StatusCodeListProps extends React.HTMLAttributes<HTMLUListElement> {
  codes: StatusCodeItem[];
}

const cls = (c: number) => (c < 300 ? "bg-emerald-500/15 text-emerald-500" : c < 400 ? "bg-sky-500/15 text-sky-500" : c < 500 ? "bg-amber-500/15 text-amber-500" : "bg-destructive/15 text-destructive");

/** A list of HTTP responses. Each code is a pill colored by class (2xx, 3xx, 4xx, 5xx) with its meaning and an optional note. */
const StatusCodeList = React.forwardRef<HTMLUListElement, StatusCodeListProps>(({ codes, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Response codes" className={cn("m-0 w-[38rem] max-w-full list-none rounded-2xl border border-border bg-card p-0", className)} {...props}>
    {codes.map((c) => (
      <li key={c.code} className="flex items-start gap-3 border-b border-border/60 px-4 py-3 last:border-0">
        <span className={cn("mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums", cls(c.code))}>{c.code}</span>
        <span className="min-w-0"><span className="block text-sm font-medium text-foreground">{c.meaning}</span>{c.description && <span className="block text-sm leading-5 text-muted-foreground">{c.description}</span>}</span>
      </li>
    ))}
  </ul>
));
StatusCodeList.displayName = "StatusCodeList";

export { StatusCodeList };
