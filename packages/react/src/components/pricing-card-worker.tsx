import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface PricingCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  /** Price text, e.g. "$12". Use "Free" or "Custom" as plain text. */
  price: string;
  /** Unit after the price, e.g. "/ month". */
  period?: string;
  description?: string;
  features: string[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  /** Highlight as the recommended plan. */
  featured?: boolean;
  /** Badge text on the featured plan. */
  badge?: string;
}

/** One pricing plan: name, price, feature list and a call to action. */
const PricingCardWorker = React.forwardRef<HTMLDivElement, PricingCardPropsWorker>(
  ({ name, price, period, description, features, ctaLabel = "Get started", onCtaClick, featured = false, badge = "Popular", className, ...props }, ref) => (
    <div
      ref={ref}
      data-featured={featured}
      className={cn("relative flex flex-col gap-4 rounded-xl border bg-card p-6 text-card-foreground", featured ? "border-primary shadow-md ring-1 ring-primary" : "border-border", className)}
      {...props}
    >
      {featured ? <span className="absolute -top-3 left-6 rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">{badge}</span> : null}
      <div>
        <h3 className="text-lg font-semibold">{name}</h3>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      <p className="flex items-baseline gap-1">
        <span className="text-4xl font-extrabold tracking-tight">{price}</span>
        {period ? <span className="text-sm text-muted-foreground">{period}</span> : null}
      </p>
      <ul className="flex-1 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span aria-hidden className="text-primary">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Button variant={featured ? "default" : "outline"} onClick={onCtaClick}>
        {ctaLabel}
      </Button>
    </div>
  )
);
PricingCardWorker.displayName = "PricingCardWorker";
export { PricingCardWorker };
