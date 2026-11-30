import * as React from "react";
import { cn } from "../lib/utils";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Usually a Button. */
  action?: React.ReactNode;
}

/** Placeholder for a list or page with nothing in it yet. */
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(({ title, description, icon, action, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-10 text-center", className)} {...props}>
    {icon && <div aria-hidden className="mb-3 flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">{icon}</div>}
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    {description && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
));
EmptyState.displayName = "EmptyState";

export { EmptyState };
