"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, CheckIcon } from "../lib/icons";

export interface CurrentPlan {
  name: string;
  price: string;
  cycle: string;
  renewalDate: string;
  features: string[];
  upgradeHint?: string;
}

export interface CurrentPlanCardProps extends React.HTMLAttributes<HTMLDivElement> {
  plan?: CurrentPlan;
  onUpgrade?: () => void;
  onManage?: () => void;
}

const DEFAULT_PLAN: CurrentPlan = {
  name: "Growth",
  price: "Rs 4,999",
  cycle: "per month",
  renewalDate: "1 Jan 2027",
  features: ["25 seats", "Unlimited projects", "Priority support", "Advanced analytics"],
  upgradeHint: "Scale adds SSO, audit logs and a dedicated manager.",
};

const CurrentPlanCard = React.forwardRef<HTMLDivElement, CurrentPlanCardProps>(
  ({ className, plan = DEFAULT_PLAN, onUpgrade, onManage, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Current plan</p>
          <h3 className="mt-0.5 font-serif text-lg text-foreground">{plan.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="text-base font-semibold tabular-nums text-foreground">{plan.price}</span>{" "}
            {plan.cycle}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
          <CheckIcon className="h-3 w-3" aria-hidden />
          Active
        </span>
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-1.5 border-t border-dashed border-border pt-3 sm:grid-cols-2">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CheckIcon className="h-3 w-3 shrink-0 text-primary" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border pt-3">
        <p className="text-xs text-muted-foreground">
          Renews on <span className="font-medium text-foreground">{plan.renewalDate}</span>
          {plan.upgradeHint ? <span className="block sm:inline"> {plan.upgradeHint}</span> : null}
        </p>
        <span className="flex items-center gap-2">
          <button
            type="button"
            onClick={onManage}
            className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Manage
          </button>
          <button
            type="button"
            onClick={onUpgrade}
            className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Upgrade
            <ArrowRightIcon className="h-3 w-3" aria-hidden />
          </button>
        </span>
      </div>
    </div>
  )
);
CurrentPlanCard.displayName = "CurrentPlanCard";

export { CurrentPlanCard };
