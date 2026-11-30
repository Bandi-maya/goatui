import * as React from "react";
import { cn } from "../lib/utils";

export interface FeatureItem {
  title: string;
  description: React.ReactNode;
  icon?: React.ReactNode;
}

export interface FeatureGridProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children"> {
  features: readonly FeatureItem[];
  columns?: 1 | 2 | 3;
  /** Boxed cards or plain text. */
  variant?: "cards" | "plain";
}

const cols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" } as const;

/** Grid of feature blurbs with optional icons. */
const FeatureGrid = React.forwardRef<HTMLUListElement, FeatureGridProps>(({ features, columns = 3, variant = "cards", className, ...props }, ref) => (
  <ul ref={ref} className={cn("grid gap-4", cols[columns], className)} {...props}>
    {features.map((f) => (
      <li key={f.title} className={cn("flex flex-col gap-2", variant === "cards" && "rounded-xl border border-border bg-card p-5 text-card-foreground")}>
        {f.icon && <span aria-hidden className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{f.icon}</span>}
        <h3 className="text-sm font-semibold">{f.title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">{f.description}</p>
      </li>
    ))}
  </ul>
));
FeatureGrid.displayName = "FeatureGrid";

export { FeatureGrid };
