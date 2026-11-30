"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ActionSheetItem {
  id: string;
  label: string;
  tone?: "default" | "destructive";
  onAction?: () => void;
}

export interface ActionSheetListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  items?: ActionSheetItem[];
  onCancel?: () => void;
}

/** Action sheet list: a stack of actions with a separated cancel button. */
export const ActionSheetList = React.forwardRef<HTMLDivElement, ActionSheetListProps>(function ActionSheetList(
  { className, title, items = [], onCancel, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div role="menu" aria-label={title} className="overflow-hidden rounded-xl bg-muted/80 backdrop-blur">
        {title && <p className="px-4 py-2.5 text-center text-xs text-muted-foreground">{title}</p>}
        {items.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="menuitem"
            onClick={a.onAction}
            className={cn(
              "block w-full px-4 py-3 text-center text-sm transition-colors hover:bg-muted motion-reduce:transition-none",
              i > 0 || title ? "border-t border-border/60" : "",
              a.tone === "destructive" ? "font-medium text-destructive" : "text-primary",
              FOCUS_RING
            )}
          >
            {a.label}
          </button>
        ))}
      </div>
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className={cn("mt-2 block w-full rounded-xl bg-card py-3 text-center text-sm font-semibold text-primary shadow-sm transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)}
        >
          Cancel
        </button>
      )}
    </div>
  );
});
