"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ApiUsageRow {
  id: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  calls: number;
  errorRate: number;
  p50Ms: number;
}

export interface ApiUsageTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rows?: ApiUsageRow[];
  title?: string;
  onChange?: (sort: "calls" | "errors") => void;
}

const DEFAULT_ROWS: ApiUsageRow[] = [
  { id: "e1", method: "GET", path: "/v1/projects", calls: 48210, errorRate: 0.2, p50Ms: 84 },
  { id: "e2", method: "POST", path: "/v1/uploads", calls: 12930, errorRate: 1.8, p50Ms: 212 },
  { id: "e3", method: "GET", path: "/v1/users/:id", calls: 31802, errorRate: 0.4, p50Ms: 61 },
  { id: "e4", method: "DELETE", path: "/v1/sessions", calls: 2041, errorRate: 4.6, p50Ms: 97 },
];

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

const ApiUsageTable = React.forwardRef<HTMLDivElement, ApiUsageTableProps>(
  ({ className, rows = DEFAULT_ROWS, title = "API usage", onChange, ...props }, ref) => {
    const [sort, setSort] = React.useState<"calls" | "errors">("calls");
    const sorted = [...rows].sort((a, b) =>
      sort === "calls" ? b.calls - a.calls : b.errorRate - a.errorRate
    );
    const maxCalls = Math.max(1, ...rows.map((r) => r.calls));

    const pick = (s: "calls" | "errors") => {
      setSort(s);
      onChange?.(s);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <div className="flex gap-1 text-xs">
            {(["calls", "errors"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sort === s}
                onClick={() => pick(s)}
                className={cn(
                  "min-h-11 rounded px-2 capitalize transition-colors duration-150",
                  sort === s ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {sorted.map((r) => (
            <li key={r.id} className="py-2.5">
              <div className="flex items-baseline gap-2">
                <span className="w-12 shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">{r.method}</span>
                <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">{r.path}</span>
                <span className="shrink-0 text-xs tabular-nums text-foreground">{fmt(r.calls)}</span>
                <span
                  className={cn(
                    "shrink-0 rounded px-1.5 text-xs tabular-nums",
                    r.errorRate >= 2 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
                  )}
                >
                  {r.errorRate.toFixed(1)}%
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 pl-12">
                <div className="h-1 flex-1 overflow-hidden rounded bg-border">
                  <div className="h-full rounded bg-primary" style={{ width: `${(r.calls / maxCalls) * 100}%` }} />
                </div>
                <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{r.p50Ms}ms</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
ApiUsageTable.displayName = "ApiUsageTable";

export { ApiUsageTable };
