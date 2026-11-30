"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton } from "../lib/auto-utils";

export interface ServiceOption {
  id: string;
  label: string;
  price: number;
}

export interface ServiceSlot {
  id: string;
  label: string;
}

export interface ServiceBookingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onSubmit"> {
  services: readonly ServiceOption[];
  slots: readonly ServiceSlot[];
  currency?: string;
  onBook?: (booking: { service: ServiceOption; slot: ServiceSlot }) => void;
}

/** Pick a service and a slot, then book. The button stays off until both are chosen. */
const ServiceBookingCard = React.forwardRef<HTMLDivElement, ServiceBookingCardProps>(({ services, slots, currency = "$", onBook, className, ...props }, ref) => {
  const [serviceId, setServiceId] = React.useState<string | null>(null);
  const [slotId, setSlotId] = React.useState("");
  const service = services.find((s) => s.id === serviceId);
  const slot = slots.find((s) => s.id === slotId);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <fieldset>
        <legend className="text-sm font-bold">Service</legend>
        <div className="mt-2 space-y-1">
          {services.map((s) => (
            <label key={s.id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 text-sm">
              <input type="radio" name="service" value={s.id} checked={serviceId === s.id} onChange={() => setServiceId(s.id)} className={cn("size-4 accent-primary", focusRing)} />
              <span className="flex-1">{s.label}</span>
              <span className="tabular-nums text-muted-foreground">{currency}{s.price}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-3 block text-sm font-bold">
        Time slot
        <select value={slotId} onChange={(e) => setSlotId(e.target.value)} className={cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 text-sm font-normal text-secondary-foreground", focusRing)}>
          <option value="">Choose a slot</option>
          {slots.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </label>
      <button type="button" disabled={!service || !slot} onClick={() => service && slot && onBook?.({ service, slot })} className={cn(pillButton, "mt-4 w-full bg-primary text-primary-foreground disabled:opacity-50")}>
        {service ? `Book · ${currency}${service.price}` : "Book"}
      </button>
    </div>
  );
});
ServiceBookingCard.displayName = "ServiceBookingCard";

export { ServiceBookingCard };
