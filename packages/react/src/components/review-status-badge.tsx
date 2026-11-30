"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ChevronDownIcon, ClockIcon, XIcon } from "../lib/icons";

export type ReviewStatus = "draft" | "in-review" | "changes-requested" | "approved";

export interface ReviewStatusBadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  status?: ReviewStatus;
  reviewer?: string;
  updated?: string;
  statuses?: ReviewStatus[];
  onStatusChange?: (status: ReviewStatus) => void;
}

const META: Record<ReviewStatus, { label: string; tone: string }> = {
  draft: { label: "Draft", tone: "bg-muted text-muted-foreground" },
  "in-review": { label: "In review", tone: "bg-primary/10 text-primary" },
  "changes-requested": { label: "Changes requested", tone: "bg-warning/10 text-warning" },
  approved: { label: "Approved", tone: "bg-success/10 text-success" },
};

const STATUS_ICON: Record<ReviewStatus, React.ComponentType<{ className?: string }>> = {
  draft: ClockIcon,
  "in-review": ClockIcon,
  "changes-requested": XIcon,
  approved: CheckIcon,
};

const ReviewStatusBadge = React.forwardRef<HTMLDivElement, ReviewStatusBadgeProps>(
  (
    {
      className,
      status = "in-review",
      reviewer = "Asha Rao",
      updated = "20m ago",
      statuses = ["draft", "in-review", "changes-requested", "approved"],
      onStatusChange,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const Icon = STATUS_ICON[status];
    return (
      <div
        ref={ref}
        className={cn(
          "relative inline-flex max-w-full items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
            META[status].tone
          )}
        >
          <Icon className="h-3 w-3" aria-hidden />
          {META[status].label}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {reviewer} · {updated}
        </span>
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Change review status"
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronDownIcon className="h-3.5 w-3.5" aria-hidden />
        </button>
        {open ? (
          <div
            role="menu"
            className="absolute right-0 top-full z-10 mt-1 w-44 rounded-md border border-border bg-card p-1 shadow-lg"
          >
            {statuses.map((s) => (
              <button
                key={s}
                type="button"
                role="menuitemradio"
                aria-checked={s === status}
                onClick={() => {
                  setOpen(false);
                  onStatusChange?.(s);
                }}
                className="flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-muted"
              >
                {META[s].label}
                {s === status ? <CheckIcon className="h-3 w-3 text-primary" aria-hidden /> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
);
ReviewStatusBadge.displayName = "ReviewStatusBadge";

export { ReviewStatusBadge };
