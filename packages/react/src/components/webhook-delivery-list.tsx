"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

export interface WebhookDelivery {
  id: string;
  event: string;
  code: number;
  time: string;
  ms: number;
}

export interface WebhookDeliveryListProps extends React.HTMLAttributes<HTMLDivElement> {
  deliveries?: WebhookDelivery[];
  title?: string;
  subtitle?: string;
  onRetry?: (id: WebhookDelivery["id"]) => void;
}

const DEFAULT_DELIVERIES: WebhookDelivery[] = [
  { id: "d1", event: "invoice.paid", code: 200, time: "09:58", ms: 120 },
  { id: "d2", event: "user.created", code: 500, time: "09:44", ms: 310 },
  { id: "d3", event: "project.updated", code: 200, time: "09:31", ms: 98 },
  { id: "d4", event: "invoice.failed", code: 422, time: "09:02", ms: 184 },
];

const WebhookDeliveryList = React.forwardRef<HTMLDivElement, WebhookDeliveryListProps>(
  (
    { className, deliveries = DEFAULT_DELIVERIES, title = "Webhooks", subtitle = "Recent deliveries", onRetry, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="mb-2">
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <ul className="divide-y divide-dashed divide-border">
        {deliveries.map((d) => {
          const ok = d.code < 400;
          return (
            <li key={d.id} className="flex min-h-11 items-center gap-2 py-2">
              <span
                className={cn(
                  "shrink-0 rounded px-1.5 py-0.5 text-xs tabular-nums",
                  ok ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                )}
              >
                {d.code}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-xs text-foreground">{d.event}</p>
                <p className="text-[11px] tabular-nums text-muted-foreground">
                  {d.time} · {d.ms}ms
                </p>
              </div>
              {!ok && (
                <button
                  type="button"
                  onClick={() => onRetry?.(d.id)}
                  className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <RefreshIcon className="h-3.5 w-3.5" />
                  Retry
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  )
);
WebhookDeliveryList.displayName = "WebhookDeliveryList";

export { WebhookDeliveryList };
