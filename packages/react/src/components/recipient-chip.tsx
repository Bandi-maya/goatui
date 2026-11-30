"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Compact recipient identity: avatar, relationship and their next occasion. */
export interface RecipientChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  name?: string;
  relationship?: string;
  nextOccasion?: string;
  initials?: string;
  selected?: boolean;
  onSelect?: () => void;
}

export const RecipientChip = React.forwardRef<HTMLButtonElement, RecipientChipProps>(
  function RecipientChip(
    {
      className,
      name = "Amma",
      relationship = "Mother",
      nextOccasion = "Birthday, 14 Dec",
      initials = "AM",
      selected = false,
      onSelect,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(selected);

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        onClick={() => {
          setOn(!on);
          onSelect?.();
        }}
        className={cn(
          "flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-3 text-left transition-colors",
          on ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-foreground">
            {name} <span className="font-normal text-muted-foreground">({relationship})</span>
          </span>
          <span className="block truncate text-xs text-muted-foreground tabular-nums">{nextOccasion}</span>
        </span>
      </button>
    );
  }
);

export default RecipientChip;
