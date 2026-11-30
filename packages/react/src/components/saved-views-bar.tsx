"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { PlusIcon, useControllable } from "../lib/select-shared";

export interface SavedView {
  id: string;
  label: string;
}

export interface SavedViewsBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onSave"> {
  views?: SavedView[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  onSaveCurrent?: () => void;
  saveLabel?: string;
}

/** Saved-views tab bar: switch between named filter states, save the current one. */
export const SavedViewsBar = React.forwardRef<HTMLDivElement, SavedViewsBarProps>(function SavedViewsBar(
  { className, views = [], activeId, defaultActiveId, onSelect, onSaveCurrent, saveLabel = "Save current", ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(activeId, defaultActiveId, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);

  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-1", className)} {...props}>
      <div role="tablist" aria-label="Saved views" className="flex flex-wrap items-center gap-1">
        {views.map((v) => {
          const on = v.id === active;
          return (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(v.id)}
              className={cn(
                "min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm font-medium transition-colors",
                FOCUS_RING,
                on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {v.label}
            </button>
          );
        })}
      </div>
      {onSaveCurrent && (
        <button
          type="button"
          onClick={onSaveCurrent}
          className={cn("flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg border border-dashed border-border px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
        >
          <PlusIcon className="size-3.5" /> {saveLabel}
        </button>
      )}
    </div>
  );
});
