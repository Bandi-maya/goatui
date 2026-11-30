"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CourierStatusBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  status: "preparing" | "picked-up" | "nearby" | "delivered" | "delayed";
  courierName?: string;
  etaMinutes?: number;
}

const COPY = {
  preparing: { head: "Preparing your order", tone: "border-border" },
  "picked-up": { head: "Picked up", tone: "border-info" },
  nearby: { head: "Courier is nearby", tone: "border-info" },
  delivered: { head: "Delivered", tone: "border-success" },
  delayed: { head: "Running late", tone: "border-warning" },
} as const;

/** Order status banner for the courier leg. The status is always a headline, with who and when beneath. */
const CourierStatusBanner = React.forwardRef<HTMLDivElement, CourierStatusBannerProps>(({ status, courierName, etaMinutes, className, ...props }, ref) => {
  const c = COPY[status];
  const sub = [courierName ? (status === "preparing" ? "" : `${courierName} is your courier`) : "", etaMinutes !== undefined && status !== "delivered" ? `Arriving in ${Math.round(etaMinutes)} min` : ""].filter(Boolean).join(" · ");
  return (
    <div ref={ref} role="status" className={cn("w-full max-w-[420px] rounded-2xl border-2 bg-card p-4 text-card-foreground", c.tone, className)} {...props}>
      <p className="font-semibold">{c.head}</p>
      {sub ? <p className="text-sm text-muted-foreground">{sub}</p> : null}
    </div>
  );
});
CourierStatusBanner.displayName = "CourierStatusBanner";

export { CourierStatusBanner };
