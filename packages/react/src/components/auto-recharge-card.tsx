"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AutoRechargeSettings {
  enabled: boolean;
  threshold: number;
  amount: number;
  methodLabel: string;
}

export interface AutoRechargeCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  currency?: string;
  balance?: number;
  settings?: AutoRechargeSettings;
  onChange?: (settings: AutoRechargeSettings) => void;
}

const DEFAULT_SETTINGS: AutoRechargeSettings = {
  enabled: true,
  threshold: 500,
  amount: 2000,
  methodLabel: "Visa ····4242",
};

const AutoRechargeCard = React.forwardRef<HTMLDivElement, AutoRechargeCardProps>(
  (
    {
      className,
      currency = "Rs ",
      balance = 640,
      settings = DEFAULT_SETTINGS,
      onChange,
      ...props
    },
    ref
  ) => {
    const [enabled, setEnabled] = React.useState(settings.enabled);
    const [threshold, setThreshold] = React.useState(String(settings.threshold));
    const [amount, setAmount] = React.useState(String(settings.amount));

    const emit = (patch: Partial<AutoRechargeSettings>) =>
      onChange?.({
        enabled,
        threshold: Number(threshold) || settings.threshold,
        amount: Number(amount) || settings.amount,
        methodLabel: settings.methodLabel,
        ...patch,
      });

    const lowBalance = balance <= settings.threshold;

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
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg text-foreground">Auto recharge</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Credit balance:{" "}
              <span
                className={cn(
                  "font-semibold tabular-nums",
                  lowBalance ? "text-warning" : "text-foreground"
                )}
              >
                {currency}
                {balance.toLocaleString("en-IN")}
              </span>
              {lowBalance ? " (low)" : ""}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Auto recharge"
            onClick={() => {
              const next = !enabled;
              setEnabled(next);
              emit({ enabled: next });
            }}
            className={cn(
              "relative h-5 w-9 shrink-0 rounded-full transition-colors",
              enabled ? "bg-primary" : "bg-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
                enabled ? "left-[1.125rem]" : "left-0.5"
              )}
            />
          </button>
        </div>
        <div className={cn("mt-3 space-y-2 border-t border-dashed border-border pt-3", !enabled && "opacity-50")}>
          <p className="text-xs text-muted-foreground">
            When the balance drops below the threshold, recharge from{" "}
            <span className="font-medium text-foreground">{settings.methodLabel}</span>.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <label>
              <span className="block text-[11px] font-medium text-muted-foreground">Threshold ({currency.trim()})</span>
              <input
                inputMode="numeric"
                aria-label="Recharge threshold"
                disabled={!enabled}
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                onBlur={() => emit({})}
                className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums text-foreground"
              />
            </label>
            <label>
              <span className="block text-[11px] font-medium text-muted-foreground">Recharge amount ({currency.trim()})</span>
              <input
                inputMode="numeric"
                aria-label="Recharge amount"
                disabled={!enabled}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() => emit({})}
                className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums text-foreground"
              />
            </label>
          </div>
        </div>
      </div>
    );
  }
);
AutoRechargeCard.displayName = "AutoRechargeCard";

export { AutoRechargeCard };
