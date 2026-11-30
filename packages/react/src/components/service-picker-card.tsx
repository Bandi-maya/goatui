"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface ServiceOption {
  id: string;
  name: string;
  detail: string;
  durationMin: number;
  price: number;
  popular?: boolean;
}

export interface ServicePickerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  services?: ServiceOption[];
  currency?: string;
  onSelect?: (id: ServiceOption["id"]) => void;
}

const DEFAULT_SERVICES: ServiceOption[] = [
  { id: "sv-1", name: "Signature haircut", detail: "Cut, wash and style", durationMin: 45, price: 799, popular: true },
  { id: "sv-2", name: "Beard sculpt", detail: "Shape, hot towel and oil", durationMin: 30, price: 449 },
  { id: "sv-3", name: "Cut + beard combo", detail: "The full chair, both services", durationMin: 70, price: 1099 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const ServicePickerCard = React.forwardRef<HTMLDivElement, ServicePickerCardProps>(
  (
    { className, services = DEFAULT_SERVICES, currency = "Rs ", onSelect, ...props },
    ref
  ) => {
    const [picked, setPicked] = React.useState(services.find((s) => s.popular)?.id ?? services[0]?.id);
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
        <h3 className="font-serif text-lg text-foreground">Choose a service</h3>
        <div role="radiogroup" aria-label="Service" className="mt-2 space-y-1.5">
          {services.map((s) => {
            const on = picked === s.id;
            return (
              <label
                key={s.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-md border p-2.5 transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="service-picker"
                  checked={on}
                  onChange={() => {
                    setPicked(s.id);
                    onSelect?.(s.id);
                  }}
                  className="h-3.5 w-3.5 accent-current"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-foreground">
                    {s.name}
                    {s.popular ? (
                      <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                        Popular
                      </span>
                    ) : null}
                  </span>
                  <span className="block text-[11px] text-muted-foreground">{s.detail}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-[11px] tabular-nums text-muted-foreground">
                  <ClockIcon className="h-3 w-3" aria-hidden />
                  {s.durationMin} min
                </span>
                <span className="w-16 shrink-0 text-right text-sm font-medium tabular-nums text-foreground">
                  {format(s.price, currency)}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }
);
ServicePickerCard.displayName = "ServicePickerCard";

export { ServicePickerCard };
