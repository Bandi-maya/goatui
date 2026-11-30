"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, PlusIcon } from "../lib/select-shared";

export interface SpeedDialAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onAction?: () => void;
}

export interface FabSpeedDialProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Main FAB label. */
  label?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  actions?: SpeedDialAction[];
}

/** Floating action button with speed dial: expands into labelled secondary actions. */
export const FabSpeedDial = React.forwardRef<HTMLDivElement, FabSpeedDialProps>(function FabSpeedDial(
  { className, label = "New", open, defaultOpen = false, onOpenChange, actions = [], ...props }, ref
) {
  const [expanded, setExpanded] = useControllable<boolean>(open, defaultOpen, onOpenChange);
  return (
    <div ref={ref} className={cn("flex w-fit flex-col items-end gap-2", className)} {...props}>
      {expanded && (
        <div role="menu" aria-label={`${label} actions`} className="flex flex-col items-end gap-2">
          {actions.map((a) => (
            <button
              key={a.id}
              type="button"
              role="menuitem"
              onClick={() => { a.onAction?.(); setExpanded(false); }}
              className={cn("flex items-center gap-2 rounded-full bg-card py-1.5 pl-3 pr-2 text-xs font-medium text-foreground shadow-md transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}
            >
              {a.label}
              <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full bg-muted">
                {a.icon ?? <span className="size-3 rounded-full bg-muted-foreground/40" />}
              </span>
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className={cn("flex size-13 items-center justify-center rounded-full bg-primary p-4 text-primary-foreground shadow-lg transition-transform duration-200 ease-out active:scale-95 motion-reduce:transition-none", expanded && "rotate-45", FOCUS_RING)}
      >
        <PlusIcon size={18} />
      </button>
    </div>
  );
});
