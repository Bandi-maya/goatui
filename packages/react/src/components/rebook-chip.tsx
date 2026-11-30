"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

export interface RebookChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  serviceLabel?: string;
  lastLabel?: string;
  onSelect?: () => void;
}

const RebookChip = React.forwardRef<HTMLButtonElement, RebookChipProps>(
  (
    {
      className,
      serviceLabel = "Signature haircut with Arjun",
      lastLabel = "last visit 6 Nov",
      onSelect,
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full max-w-full items-center gap-2.5 rounded-full border border-border bg-card py-2 pl-2 pr-3 text-left",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        "transition-colors hover:bg-muted",
        className
      )}
      {...props}
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <RefreshIcon className="h-3.5 w-3.5 text-primary" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-foreground">Book again: {serviceLabel}</span>
        <span className="block text-[10px] text-muted-foreground">{lastLabel}</span>
      </span>
      <span className="shrink-0 text-[11px] font-medium text-primary">Rebook</span>
    </button>
  )
);
RebookChip.displayName = "RebookChip";

export { RebookChip };
