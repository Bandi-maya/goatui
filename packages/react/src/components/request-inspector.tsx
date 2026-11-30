"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface InspectorTab {
  id: string;
  label: string;
  content: string;
}

export interface RequestInspectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "content"> {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url?: string;
  /** HTTP status code, e.g. 200. */
  status?: number;
  duration?: string;
  tabs?: InspectorTab[];
  defaultTab?: string;
}

const METHOD_TONE: Record<string, string> = {
  GET: "text-success",
  POST: "text-primary",
  PUT: "text-warning",
  PATCH: "text-warning",
  DELETE: "text-destructive",
};

const DEMO_TABS: InspectorTab[] = [
  { id: "request", label: "Request", content: 'GET /api/components\nauthorization: Bearer sk_9fd2\naccept: application/json' },
  { id: "response", label: "Response", content: '{\n  "components": 128,\n  "cached": true\n}' },
];

/** Request/response inspector with tabbed panels. */
export const RequestInspector = React.forwardRef<HTMLDivElement, RequestInspectorProps>(function RequestInspector(
  { className, method = "GET", url = "/api/components", status = 200, duration = "12ms", tabs = DEMO_TABS, defaultTab, ...props }, ref
) {
  const [active, setActive] = React.useState(defaultTab ?? tabs[0]?.id);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  const ok = status < 400;
  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      <div className="flex items-center gap-2 border-b border-border px-3 py-2 font-mono text-[12px]">
        <span className={cn("shrink-0 font-bold", METHOD_TONE[method])}>{method}</span>
        <span className="min-w-0 flex-1 truncate text-foreground">{url}</span>
        <span className={cn("shrink-0 tabular-nums font-medium", ok ? "text-success" : "text-destructive")}>{status}</span>
        <span className="shrink-0 tabular-nums text-muted-foreground">{duration}</span>
      </div>
      <div role="tablist" aria-label="Inspector views" className="flex gap-1 border-b border-border px-2 pt-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === tab?.id}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-t-md border-b-2 px-2.5 py-1.5 text-xs font-medium",
              t.id === tab?.id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <pre role="tabpanel" className="max-h-56 overflow-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-[12px] leading-relaxed text-muted-foreground">
          {tab.content}
        </pre>
      )}
    </div>
  );
});
