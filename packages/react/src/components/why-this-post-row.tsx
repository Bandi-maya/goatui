"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WhyThisPostRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAction"> {
  reasonLabel?: string;
  actions?: { id: string; label: string }[];
  onAction?: (id: string) => void;
}

const DEFAULT_ACTIONS = [
  { id: "wa-1", label: "More like this" },
  { id: "wa-2", label: "Less like this" },
];

const WhyThisPostRow = React.forwardRef<HTMLDivElement, WhyThisPostRowProps>(
  (
    {
      className,
      reasonLabel = "Because you follow @ananya.builds and liked 3 posts about design systems",
      actions = DEFAULT_ACTIONS,
      onAction,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full max-w-full items-center gap-2 rounded-md border border-border bg-card px-3 py-2",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          Why this post
        </span>
        <span className="block truncate text-xs text-foreground">{reasonLabel}</span>
      </span>
      <span className="flex shrink-0 gap-1">
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onAction?.(a.id)}
            className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            {a.label}
          </button>
        ))}
      </span>
    </div>
  )
);
WhyThisPostRow.displayName = "WhyThisPostRow";

export { WhyThisPostRow };
