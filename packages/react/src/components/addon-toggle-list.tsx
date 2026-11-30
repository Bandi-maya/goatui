"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SubscriptionAddon {
  id: string;
  label: string;
  detail: string;
  monthlyPrice: number;
  enabled?: boolean;
}

export interface AddonToggleListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  addons?: SubscriptionAddon[];
  currency?: string;
  cycleLabel?: string;
  onChange?: (enabled: string[], monthlyDelta: number) => void;
}

const DEFAULT_ADDONS: SubscriptionAddon[] = [
  { id: "sa-1", label: "Extra storage", detail: "100 GB on top of the plan", monthlyPrice: 199, enabled: true },
  { id: "sa-2", label: "Priority support", detail: "Answers within two hours", monthlyPrice: 499 },
  { id: "sa-3", label: "Custom domain pack", detail: "Five extra domains", monthlyPrice: 149 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const AddonToggleList = React.forwardRef<HTMLDivElement, AddonToggleListProps>(
  (
    { className, addons = DEFAULT_ADDONS, currency = "Rs ", cycleLabel = "/mo", onChange, ...props },
    ref
  ) => {
    const [enabled, setEnabled] = React.useState<string[]>(
      addons.filter((a) => a.enabled).map((a) => a.id)
    );
    const delta = addons.filter((a) => enabled.includes(a.id)).reduce((s, a) => s + a.monthlyPrice, 0);
    const toggle = (id: string) => {
      const next = enabled.includes(id) ? enabled.filter((e) => e !== id) : [...enabled, id];
      setEnabled(next);
      onChange?.(next, addons.filter((a) => next.includes(a.id)).reduce((s, a) => s + a.monthlyPrice, 0));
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
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Plan add-ons</h3>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {delta > 0 ? `+${format(delta, currency)}${cycleLabel}` : "None active"}
          </span>
        </div>
        <ul className="mt-2 divide-y divide-dashed divide-border">
          {addons.map((a) => {
            const on = enabled.includes(a.id);
            return (
              <li key={a.id} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-foreground">{a.label}</span>
                  <span className="block text-[11px] text-muted-foreground">{a.detail}</span>
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {format(a.monthlyPrice, currency)}{cycleLabel}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Toggle ${a.label}`}
                  onClick={() => toggle(a.id)}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                    on ? "bg-primary" : "bg-border"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
                      on ? "left-[1.125rem]" : "left-0.5"
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Changes apply from the next billing cycle.
        </p>
      </div>
    );
  }
);
AddonToggleList.displayName = "AddonToggleList";

export { AddonToggleList };
