"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ServiceState = "operational" | "degraded" | "outage" | "maintenance";

export interface ServiceEntry {
  id: string;
  name: string;
  state: ServiceState;
  /** Latency or note shown on the right. */
  detail?: string;
}

export interface ServiceStatusPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  services: readonly ServiceEntry[];
  onServiceSelect?: (id: string) => void;
}

const WORD: Record<ServiceState, string> = { operational: "Operational", degraded: "Degraded", outage: "Outage", maintenance: "Maintenance" };

/** Service health list. The banner on top is worded from the worst state present, and rows with problems sort first. */
const ServiceStatusPanel = React.forwardRef<HTMLDivElement, ServiceStatusPanelProps>(({ services, onServiceSelect, className, ...props }, ref) => {
  const rank: Record<ServiceState, number> = { outage: 0, degraded: 1, maintenance: 2, operational: 3 };
  const sorted = [...services].sort((a, b) => rank[a.state] - rank[b.state]);
  const worst = sorted[0]?.state ?? "operational";
  const bad = services.filter((s) => s.state !== "operational").length;
  const banner = worst === "operational" ? "All systems operational" : worst === "outage" ? `Outage affecting ${bad} ${bad === 1 ? "service" : "services"}` : `${bad} ${bad === 1 ? "service" : "services"} need attention`;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <p role="status" className={cn("rounded-t-md px-3 py-2 text-sm font-medium", worst === "operational" ? "bg-muted text-foreground" : worst === "outage" ? "bg-destructive text-destructive-foreground" : "bg-foreground text-background")}>{banner}</p>
      <ul className="divide-y divide-border">
        {sorted.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => onServiceSelect?.(s.id)} className="flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
              <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", s.state === "operational" ? "bg-primary" : s.state === "outage" ? "bg-destructive" : s.state === "degraded" ? "bg-foreground" : "bg-border")} />
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{s.name}</span>
              {s.detail && <span className="text-xs tabular-nums text-muted-foreground">{s.detail}</span>}
              <span className="w-24 text-right text-xs text-muted-foreground">{WORD[s.state]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});
ServiceStatusPanel.displayName = "ServiceStatusPanel";

export { ServiceStatusPanel };
