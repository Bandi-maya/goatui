"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckMark } from "./drawn-checkbox";

export interface CheckboxCardProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "value" | "title"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Card heading, shown next to the check badge. */
  title: React.ReactNode;
  /** Large value line, e.g. a price. */
  value?: React.ReactNode;
  description?: React.ReactNode;
}

/** A selectable tile that behaves as a checkbox. Combine several for multi-select. */
const CheckboxCard = React.forwardRef<HTMLButtonElement, CheckboxCardProps>(
  ({ checked, defaultChecked = false, onCheckedChange, title, value, description, className, onClick, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={on}
        data-state={on ? "checked" : "unchecked"}
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-1 rounded-xl border bg-card p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          on ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
          className
        )}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (checked === undefined) setInner(!on);
          onCheckedChange?.(!on);
        }}
        {...props}
      >
        <span className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <span
            aria-hidden
            className={cn(
              "relative inline-grid size-5 place-items-center rounded-full border",
              on ? "border-transparent" : "border-input"
            )}
          >
            <CheckMark state={on} size={12} />
          </span>
        </span>
        {value ? <span className="text-xl font-bold tracking-tight text-foreground">{value}</span> : null}
        {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
      </button>
    );
  }
);
CheckboxCard.displayName = "CheckboxCard";

export { CheckboxCard };
