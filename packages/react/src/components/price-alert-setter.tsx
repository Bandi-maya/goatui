"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCross } from "../lib/sections";

export interface PriceAlertSetterProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit" | "title"> {
  "aria-label": string;
  symbol: string;
  currentPrice?: string;
  currency?: string;
  onSet?: (alert: { direction: "above" | "below"; target: number }) => void;
  onRemove?: () => void;
}

/** Price alert setter: above/below pills, a target input and a removable armed pill. */
const PriceAlertSetter = React.forwardRef<HTMLElement, PriceAlertSetterProps>(
  ({ className, "aria-label": ariaLabel, symbol, currentPrice, currency = "$", onSet, onRemove, ...props }, ref) => {
    const [direction, setDirection] = React.useState<"above" | "below">("above");
    const [target, setTarget] = React.useState("");
    const [armed, setArmed] = React.useState<{ direction: "above" | "below"; target: number } | null>(null);
    const [error, setError] = React.useState(false);
    const uid = React.useId();
    const set = (e: React.FormEvent) => {
      e.preventDefault();
      const t = Number(target);
      if (!(t > 0)) {
        setError(true);
        return;
      }
      setError(false);
      setArmed({ direction, target: t });
      onSet?.({ direction, target: t });
    };
    const remove = () => {
      setArmed(null);
      onRemove?.();
    };
    const pill = (active: boolean) =>
      cn(
        "min-h-11 flex-1 rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:bg-muted/40"
      );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-semibold text-foreground">{symbol}</p>
              {currentPrice && <p className="text-sm tabular-nums text-muted-foreground">{currentPrice}</p>}
            </div>
            {armed ? (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-success/40 bg-success/5 px-3 py-2">
                <span className="flex min-w-0 items-center gap-2 text-sm">
                  <IconCheck size={16} className="shrink-0 text-success" />
                  <span className="truncate text-foreground">
                    Alert {armed.direction} {currency}{armed.target.toLocaleString()}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label="Remove alert"
                  onClick={remove}
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <IconCross size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={set} noValidate className="mt-3">
                <div role="radiogroup" aria-label="Direction" className="flex gap-2">
                  <button type="button" role="radio" aria-checked={direction === "above"} onClick={() => setDirection("above")} className={pill(direction === "above")}>Above</button>
                  <button type="button" role="radio" aria-checked={direction === "below"} onClick={() => setDirection("below")} className={pill(direction === "below")}>Below</button>
                </div>
                <div className="mt-2 flex gap-2">
                  <label className="sr-only" htmlFor={uid}>Target price</label>
                  <input
                    id={uid}
                    type="number"
                    min={0}
                    step="0.01"
                    value={target}
                    onChange={(e) => { setTarget(e.target.value); if (error) setError(false); }}
                    placeholder="Target"
                    aria-invalid={error || undefined}
                    className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm tabular-nums text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Set
                  </button>
                </div>
                {error && <p role="alert" className="mt-2 text-sm text-destructive">Enter a target price.</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }
);
PriceAlertSetter.displayName = "PriceAlertSetter";

export { PriceAlertSetter };
