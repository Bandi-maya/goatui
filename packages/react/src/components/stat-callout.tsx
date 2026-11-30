import * as React from "react";
import { cn } from "../lib/utils";

export interface StatCalloutProps extends React.HTMLAttributes<HTMLElement> {
  /** The big number or value. */
  value: React.ReactNode;
  /** What the number measures. */
  label: React.ReactNode;
  /** Source or note under the label. */
  source?: React.ReactNode;
}

/** Editorial stat: one big number with a label, for use inside articles. Not a dashboard card. */
export const StatCallout = React.forwardRef<HTMLElement, StatCalloutProps>(({ value, label, source, className, ...props }, ref) => (
  <figure ref={ref} className={cn("my-8 rounded-xl border border-border bg-card p-6 text-card-foreground", className)} {...props}>
    <p className="text-5xl font-bold tracking-tight text-primary">{value}</p>
    <figcaption className="mt-2">
      <span className="block text-base font-medium">{label}</span>
      {source && <span className="mt-1 block text-xs text-muted-foreground">{source}</span>}
    </figcaption>
  </figure>
));
StatCallout.displayName = "StatCallout";
