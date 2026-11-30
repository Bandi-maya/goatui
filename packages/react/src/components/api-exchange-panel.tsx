"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ApiExchange {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  status: number;
  durationMs: number;
  requestHeaders?: Record<string, string>;
  requestBody?: string;
  responseHeaders?: Record<string, string>;
  responseBody?: string;
}

export interface ApiExchangePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  exchange: ApiExchange;
}

const TABS = ["Request", "Response", "Headers"] as const;

/** One HTTP exchange: method and URL, a status capsule colored by class (2xx, 4xx, 5xx), timing, and Request, Response and Headers tabs. */
const ApiExchangePanel = React.forwardRef<HTMLDivElement, ApiExchangePanelProps>(({ exchange: x, className, ...props }, ref) => {
  const [tab, setTab] = React.useState<(typeof TABS)[number]>("Response");
  const ok = x.status < 300, warn = x.status >= 400 && x.status < 500;
  const code = (s?: string) => <pre className="m-0 max-h-48 overflow-auto p-4 font-mono text-xs leading-5 text-foreground">{s || "No body"}</pre>;
  const hdrs = (h?: Record<string, string>) => <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 p-4 font-mono text-xs">{Object.entries(h ?? {}).map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="m-0 break-all text-foreground">{v}</dd></React.Fragment>)}</dl>;
  return (
    <div ref={ref} className={cn("w-[34rem] max-w-full overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
        <span className="rounded-full bg-primary px-2.5 py-0.5 font-mono text-xs font-semibold text-primary-foreground">{x.method}</span>
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground" title={x.url}>{x.url}</span>
        <span className={cn("rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums", ok ? "bg-emerald-500/15 text-emerald-500" : warn ? "bg-amber-500/15 text-amber-500" : "bg-destructive/15 text-destructive")}>{x.status}</span>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{x.durationMs} ms</span>
      </div>
      <div role="tablist" aria-label="Exchange sections" className="flex gap-1 border-b border-border p-1">
        {TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("inline-flex h-11 items-center rounded-full px-4 text-xs font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", tab === t ? "bg-muted text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>{t}</button>)}
      </div>
      <div role="tabpanel">{tab === "Request" ? code(x.requestBody) : tab === "Response" ? code(x.responseBody) : <>{hdrs(x.requestHeaders)}<div className="border-t border-border" />{hdrs(x.responseHeaders)}</>}</div>
    </div>
  );
});
ApiExchangePanel.displayName = "ApiExchangePanel";

export { ApiExchangePanel };
