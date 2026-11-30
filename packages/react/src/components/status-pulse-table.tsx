"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TONE_DOT_MAP, type StatusTone } from "../lib/table-shared";

export interface StatusService {
  name: string;
  label: string;
  tone?: StatusTone;
  uptime: string;
  latency: string;
}

export interface StatusPulseTableProps extends React.HTMLAttributes<HTMLDivElement> {
  services?: StatusService[];
  /** Pulse animation on status dots; default true. */
  pulse?: boolean;
}

const DEMO_SERVICES: StatusService[] = [
  { name: "api.goatui.dev", uptime: "99.99%", latency: "42ms", tone: "success", label: "Operational" },
  { name: "cdn.goatui.dev", uptime: "99.95%", latency: "18ms", tone: "success", label: "Operational" },
  { name: "auth.goatui.dev", uptime: "99.81%", latency: "210ms", tone: "warning", label: "Degraded" },
  { name: "hooks.goatui.dev", uptime: "98.20%", latency: "—", tone: "destructive", label: "Outage" },
];

/** Service health table with pulsing status dots. */
const StatusPulseTable = React.forwardRef<HTMLDivElement, StatusPulseTableProps>(
  ({ services = DEMO_SERVICES, pulse = true, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <th className="px-3 py-2.5">Service</th>
            <th className="px-3 py-2.5">Status</th>
            <th className="px-3 py-2.5">Uptime 30d</th>
            <th className="px-3 py-2.5">Latency</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {services.map((s) => (
            <tr key={s.name} data-tone={s.tone ?? "muted"} className="transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5 font-mono text-[12px] text-foreground">{s.name}</td>
              <td className="px-3 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-foreground">
                  <span className="relative flex size-2">
                    {pulse && (s.tone === "warning" || s.tone === "destructive") && (
                      <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden", TONE_DOT_MAP[s.tone ?? "muted"])} />
                    )}
                    <span className={cn("relative inline-flex size-2 rounded-full", TONE_DOT_MAP[s.tone ?? "muted"])} />
                  </span>
                  {s.label}
                </span>
              </td>
              <td className="px-3 py-2.5 tabular-nums text-foreground">{s.uptime}</td>
              <td className="px-3 py-2.5 tabular-nums text-foreground">{s.latency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
StatusPulseTable.displayName = "StatusPulseTable";

export { StatusPulseTable };
