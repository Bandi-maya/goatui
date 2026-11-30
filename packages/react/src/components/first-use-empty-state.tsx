"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StSparkle } from "./states-shared";

export interface EmptyStateStep {
  title: string;
  description?: string;
}

export interface FirstUseEmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  steps?: EmptyStateStep[];
  ctaLabel?: string;
  onCta?: () => void;
  skipLabel?: string;
  onSkip?: () => void;
}

const DEFAULT_STEPS: EmptyStateStep[] = [
  { title: "Create a project", description: "A home for your work." },
  { title: "Invite your team", description: "Collaborate in real time." },
  { title: "Ship your first update", description: "Publish when ready." },
];

const FirstUseEmptyState = React.forwardRef<HTMLDivElement, FirstUseEmptyStateProps>(
  (
    {
      icon,
      title = "Start your first project",
      description = "Nothing here yet. Three quick steps to get going.",
      steps = DEFAULT_STEPS,
      ctaLabel = "Create project",
      onCta,
      skipLabel = "I'll explore first",
      onSkip,
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn("flex flex-col items-center rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center", className)}
      {...props}
    >
      <span className="rounded-full bg-muted p-3 text-muted-foreground">
        {icon ?? <StSparkle width={22} height={22} />}
      </span>
      <h2 className="mt-4 text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
      <ol className="mt-5 flex w-full max-w-md flex-col gap-2 text-left">
        {steps.map((s, i) => (
          <li key={i} className="flex items-start gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground">{s.title}</p>
              {s.description ? <p className="text-[11px] text-muted-foreground">{s.description}</p> : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex items-center gap-3">
        {onCta ? (
          <button
            type="button"
            onClick={onCta}
            className="rounded-md bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            {ctaLabel}
          </button>
        ) : null}
        {onSkip ? (
          <button type="button" onClick={onSkip} className="text-xs text-muted-foreground hover:text-foreground">
            {skipLabel}
          </button>
        ) : null}
      </div>
    </div>
  ),
);
FirstUseEmptyState.displayName = "FirstUseEmptyState";
export { FirstUseEmptyState };
