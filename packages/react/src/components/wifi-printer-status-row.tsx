"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ServiceState = "online" | "slow" | "offline";

export interface ServiceStatus { id: string; name: string; state: ServiceState; /** Detail such as 220 Mbps or 3 jobs queued. */ detail?: string }

export interface WifiPrinterStatusRowProps extends React.HTMLAttributes<HTMLUListElement> {
  services: readonly ServiceStatus[];
}

const WORD: Record<ServiceState, string> = { online: "Online", slow: "Slow", offline: "Offline" };

/** Status of shared office services such as Wi-Fi and printers. Each is a cell with the name, the state in words with a mark (tick, wave, cross) and a detail, so a glance shows what is down. */
const WifiPrinterStatusRow = React.forwardRef<HTMLUListElement, WifiPrinterStatusRowProps>(({ services, className, ...props }, ref) => (
  <ul ref={ref} className={cn("grid w-full max-w-md gap-1.5 rounded-md border border-border bg-card p-3", className)} style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(services.length, 1), 3)}, minmax(0, 1fr))` }} {...props}>
    {services.map((s) => (
      <li key={s.id} className={cn("flex flex-col gap-0.5 rounded-md border-2 p-2", s.state === "online" ? "border-border" : s.state === "slow" ? "border-dashed border-foreground" : "border-foreground bg-foreground text-background")}>
        <span className="break-words text-sm font-semibold">{s.name}</span>
        <span className="flex items-center gap-1 text-xs font-semibold"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{s.state === "online" ? <path d="M4 10.5l4 4 8-9" /> : s.state === "slow" ? <path d="M2 10c2-3 4-3 6 0s4 3 6 0 3-2 4-1" /> : <path d="M5 5l10 10M15 5L5 15" />}</svg>{WORD[s.state]}</span>
        {s.detail && <span className={cn("text-xs", s.state === "offline" ? "opacity-80" : "text-muted-foreground")}>{s.detail}</span>}
      </li>
    ))}
  </ul>
));
WifiPrinterStatusRow.displayName = "WifiPrinterStatusRow";

export { WifiPrinterStatusRow };
