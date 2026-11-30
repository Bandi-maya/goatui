"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface DowngradeLoss {
  id: string;
  label: string;
  detail?: string;
}

export interface DowngradeLossCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  fromPlan?: string;
  toPlan?: string;
  losses?: DowngradeLoss[];
  effectiveLabel?: string;
  onConfirm?: () => void;
  onKeep?: () => void;
}

const DEFAULT_LOSSES: DowngradeLoss[] = [
  { id: "dl-1", label: "Unlimited projects", detail: "Drops to 3 active projects" },
  { id: "dl-2", label: "Priority support", detail: "Back to the community queue" },
  { id: "dl-3", label: "Custom domains", detail: "Two domains are disconnected" },
];

const DowngradeLossCard = React.forwardRef<HTMLDivElement, DowngradeLossCardProps>(
  (
    {
      className,
      fromPlan = "Pro",
      toPlan = "Starter",
      losses = DEFAULT_LOSSES,
      effectiveLabel = "Takes effect 1 Jan 2027 - nothing changes until then.",
      onConfirm,
      onKeep,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="font-serif text-lg text-foreground">
        What you lose on {toPlan}
      </h3>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Moving from {fromPlan}. {effectiveLabel}
      </p>
      <ul className="mt-3 space-y-2">
        {losses.map((l) => (
          <li key={l.id} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-destructive/10">
              <XIcon className="h-3 w-3 text-destructive" aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-foreground">{l.label}</span>
              {l.detail ? <span className="block text-[11px] text-muted-foreground">{l.detail}</span> : null}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-col gap-2 border-t border-dashed border-border pt-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Downgrade anyway
        </button>
        <button
          type="button"
          onClick={onKeep}
          className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Keep {fromPlan}
        </button>
      </div>
    </div>
  )
);
DowngradeLossCard.displayName = "DowngradeLossCard";

export { DowngradeLossCard };
