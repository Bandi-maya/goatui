"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InstallmentPlan {
  id: string;
  months: number;
  monthly: number;
  interestNote?: string;
  recommended?: boolean;
}

export interface InstallmentPlanPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  totalLabel?: string;
  plans?: InstallmentPlan[];
  currency?: string;
  onChange?: (id: InstallmentPlan["id"]) => void;
}

const DEFAULT_PLANS: InstallmentPlan[] = [
  { id: "em-1", months: 3, monthly: 1833, interestNote: "No cost" },
  { id: "em-2", months: 6, monthly: 949, interestNote: "No cost", recommended: true },
  { id: "em-3", months: 12, monthly: 512, interestNote: "13% p.a." },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const InstallmentPlanPicker = React.forwardRef<HTMLDivElement, InstallmentPlanPickerProps>(
  (
    {
      className,
      totalLabel = "Rs 5,499",
      plans = DEFAULT_PLANS,
      currency = "Rs ",
      onChange,
      ...props
    },
    ref
  ) => {
    const [picked, setPicked] = React.useState(plans.find((p) => p.recommended)?.id ?? plans[0]?.id);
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
          <h3 className="font-serif text-lg text-foreground">Pay in installments</h3>
          <span className="text-[11px] text-muted-foreground">Total <span className="tabular-nums text-foreground">{totalLabel}</span></span>
        </div>
        <div role="radiogroup" aria-label="Installment plan" className="mt-2 space-y-1.5">
          {plans.map((p) => {
            const on = picked === p.id;
            return (
              <label
                key={p.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-md border p-2.5 transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="installment-plan"
                  checked={on}
                  onChange={() => {
                    setPicked(p.id);
                    onChange?.(p.id);
                  }}
                  className="h-3.5 w-3.5 accent-current"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-foreground">
                    {p.months} x <span className="font-semibold tabular-nums">{format(p.monthly, currency)}</span>
                    {p.recommended ? (
                      <span className="ml-1.5 rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-medium text-success">
                        Best value
                      </span>
                    ) : null}
                  </span>
                  <span className="block text-[11px] text-muted-foreground">{p.interestNote}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }
);
InstallmentPlanPicker.displayName = "InstallmentPlanPicker";

export { InstallmentPlanPicker };
