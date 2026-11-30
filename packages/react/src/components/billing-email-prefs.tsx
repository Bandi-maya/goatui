"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BillingEmailPref {
  id: string;
  label: string;
  detail: string;
  on: boolean;
  locked?: boolean;
}

export interface BillingEmailPrefsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  prefs?: BillingEmailPref[];
  recipientLabel?: string;
  onChange?: (enabled: string[]) => void;
}

const DEFAULT_PREFS: BillingEmailPref[] = [
  { id: "bp-1", label: "Receipts", detail: "After every successful charge", on: true, locked: true },
  { id: "bp-2", label: "Failed payments", detail: "When a charge does not go through", on: true },
  { id: "bp-3", label: "Upcoming renewal", detail: "Three days before the cycle turns", on: true },
  { id: "bp-4", label: "Plan changes", detail: "Upgrades, downgrades and add-ons", on: false },
];

const BillingEmailPrefs = React.forwardRef<HTMLDivElement, BillingEmailPrefsProps>(
  (
    { className, prefs = DEFAULT_PREFS, recipientLabel = "Going to bandi@example.com", onChange, ...props },
    ref
  ) => {
    const [enabled, setEnabled] = React.useState<string[]>(prefs.filter((p) => p.on).map((p) => p.id));
    const toggle = (p: BillingEmailPref) => {
      if (p.locked) return;
      const next = enabled.includes(p.id) ? enabled.filter((e) => e !== p.id) : [...enabled, p.id];
      setEnabled(next);
      onChange?.(next);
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
        <h3 className="font-serif text-lg text-foreground">Billing emails</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{recipientLabel}</p>
        <ul className="mt-2 divide-y divide-dashed divide-border">
          {prefs.map((p) => {
            const on = enabled.includes(p.id);
            return (
              <li key={p.id} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-foreground">
                    {p.label}
                    {p.locked ? (
                      <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                        Always on
                      </span>
                    ) : null}
                  </span>
                  <span className="block text-[11px] text-muted-foreground">{p.detail}</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Email me: ${p.label}`}
                  aria-disabled={p.locked || undefined}
                  onClick={() => toggle(p)}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                    on ? "bg-primary" : "bg-border",
                    p.locked && "cursor-not-allowed opacity-50"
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
      </div>
    );
  }
);
BillingEmailPrefs.displayName = "BillingEmailPrefs";

export { BillingEmailPrefs };
