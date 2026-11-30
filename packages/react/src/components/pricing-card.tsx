import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface PricingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  /** Display price, already formatted, e.g. "$12". Use a string like "Custom" for contact plans. */
  price: string;
  /** Text after the price, e.g. "/ month". */
  period?: string;
  description?: React.ReactNode;
  features: readonly string[];
  /** Highlights the plan with a primary border and badge. */
  featured?: boolean;
  featuredLabel?: string;
  /** Call-to-action slot, usually a full-width Button. */
  action?: React.ReactNode;
}

/** One pricing plan. Features are a real list with check marks hidden from screen readers. */
const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  ({ name, price, period, description, features, featured = false, featuredLabel = "Most popular", action, className, ...props }, ref) => (
    <div
      ref={ref}
      data-featured={featured || undefined}
      className={cn("relative flex flex-col rounded-2xl border bg-card p-6 text-card-foreground", featured ? "border-primary shadow-md" : "border-border", className)}
      {...props}
    >
      {featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">{featuredLabel}</span>}
      <h3 className="text-sm font-semibold">{name}</h3>
      <p className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tabular-nums tracking-tight">{price}</span>
        {period && <span className="text-xs text-muted-foreground">{period}</span>}
      </p>
      {description && <p className="mt-2 text-xs text-muted-foreground">{description}</p>}
      <ul className="mt-5 flex-1 space-y-2 text-xs">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
);
PricingCard.displayName = "PricingCard";

export { PricingCard };
