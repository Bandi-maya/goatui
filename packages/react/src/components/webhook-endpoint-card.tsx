"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/dev-utils";

export interface WebhookEndpointCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  url: string;
  events: readonly string[];
  /** Deliveries in the last 24 hours. */
  delivered: number;
  failed: number;
  enabled?: boolean;
  defaultEnabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  onSendTest?: () => void;
}

/** A webhook endpoint with delivery health, an on and off switch and a test button. */
const WebhookEndpointCard = React.forwardRef<HTMLDivElement, WebhookEndpointCardProps>(({ url, events, delivered, failed, enabled, defaultEnabled = true, onEnabledChange, onSendTest, className, ...props }, ref) => {
  const [on, setOn] = useControllable(enabled, defaultEnabled, onEnabledChange);
  const total = delivered + failed;
  const rate = total ? (delivered / total) * 100 : 100;
  const health = !total ? "No deliveries yet" : rate >= 99 ? "Healthy" : rate >= 90 ? "Degraded" : "Failing";
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[460px]", !on && "opacity-80", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <code className="min-w-0 truncate font-mono text-sm">{url}</code>
        <button type="button" role="switch" aria-checked={on} aria-label={`Endpoint ${url}`} onClick={() => setOn(!on)} className={cn("min-h-11 shrink-0 rounded-full px-3 text-xs font-semibold", on ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground", focusRing)}>{on ? "On" : "Off"}</button>
      </div>
      <ul aria-label="Events" className="mt-2 flex flex-wrap gap-1">{events.map((e) => <li key={e} className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground">{e}</li>)}</ul>
      <p role="status" className="mt-3 text-sm"><strong className={cn(health === "Healthy" ? "text-success" : health === "Failing" ? "text-destructive" : health === "Degraded" ? "text-warning" : "text-muted-foreground")}>{health}</strong>{total ? <span className="text-xs text-muted-foreground"> · {rate.toFixed(1)}% of {total.toLocaleString("en-US")} delivered, {failed} failed</span> : null}</p>
      {onSendTest ? <button type="button" onClick={onSendTest} disabled={!on} className={cn(pillButton, "mt-3 bg-secondary text-secondary-foreground disabled:opacity-50")}>Send test event</button> : null}
    </div>
  );
});
WebhookEndpointCard.displayName = "WebhookEndpointCard";

export { WebhookEndpointCard };
