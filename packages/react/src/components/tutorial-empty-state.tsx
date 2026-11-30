import * as React from "react";
import { cn } from "../lib/utils";

export interface TutorialStep {
  title: string;
  description?: string;
}

export interface TutorialEmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description?: string;
  /** 2 to 4 short steps work best. */
  steps: readonly TutorialStep[];
  /** Primary action, usually a button. */
  action?: React.ReactNode;
  icon?: React.ReactNode;
}

/** Empty state that teaches: a title, numbered steps and one action. */
const TutorialEmptyState = React.forwardRef<HTMLDivElement, TutorialEmptyStateProps>(({ title, description, steps, action, icon, className, ...props }, ref) => (
  <div ref={ref} className={cn("mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-dashed border-border p-8 text-center", className)} {...props}>
    {icon && <div aria-hidden className="text-3xl">{icon}</div>}
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    {steps.length > 0 && (
      <ol className="w-full space-y-3 text-left">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold tabular-nums text-primary">{i + 1}</span>
            <span><span className="block text-sm font-medium">{s.title}</span>{s.description && <span className="block text-xs text-muted-foreground">{s.description}</span>}</span>
          </li>
        ))}
      </ol>
    )}
    {action}
  </div>
));
TutorialEmptyState.displayName = "TutorialEmptyState";

export { TutorialEmptyState };
