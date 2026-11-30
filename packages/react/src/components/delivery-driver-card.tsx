"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export type DriverOrderStatus = "heading-to-restaurant" | "picked-up" | "on-the-way" | "arriving";

const STATUS_LABELS: Record<DriverOrderStatus, string> = {
  "heading-to-restaurant": "Heading to the restaurant",
  "picked-up": "Order picked up",
  "on-the-way": "On the way",
  arriving: "Arriving now",
};

export interface DeliveryDriverCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  avatarUrl?: string;
  orderId?: string;
  /** Minutes until arrival. */
  etaMinutes?: number;
  status?: DriverOrderStatus;
  phone?: string;
  onMessage?: () => void;
}

/** Delivery driver card: the driver on your food order, with order ETA, status and contact. */
export const DeliveryDriverCard = React.forwardRef<HTMLDivElement, DeliveryDriverCardProps>(function DeliveryDriverCard(
  { className, name, avatarUrl, orderId, etaMinutes, status = "on-the-way", phone, onMessage, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-3">
        {avatarUrl ? <img alt="" src={avatarUrl} className="size-11 shrink-0 rounded-full bg-muted object-cover" /> : <InitialsAvatar name={name ?? "?"} size={44} />}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {STATUS_LABELS[status]}
            {orderId && <span className="tabular-nums"> · #{orderId}</span>}
          </p>
        </div>
        {etaMinutes != null && (
          <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
            {etaMinutes} <span className="text-xs font-normal text-muted-foreground">min</span>
          </p>
        )}
      </div>
      {(phone || onMessage) && (
        <div className="mt-3 flex gap-2">
          {onMessage && (
            <button type="button" onClick={onMessage} className={cn("flex-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
              Message
            </button>
          )}
          {phone && (
            <a href={`tel:${phone}`} aria-label={`Call ${name ?? "driver"}`} className={cn("flex-1 rounded-full bg-primary px-3 py-1.5 text-center text-xs font-medium text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
              Call
            </a>
          )}
        </div>
      )}
    </div>
  );
});
