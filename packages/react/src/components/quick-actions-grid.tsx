"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Small text under the label, for example a shortcut. */
  hint?: string;
  disabled?: boolean;
  /** Count shown as a badge. */
  badge?: number;
}

export interface QuickActionsGridProps extends React.HTMLAttributes<HTMLDivElement> {
  actions: readonly QuickAction[];
  /** Columns on a wide container. Two on narrow ones. */
  columns?: 2 | 3 | 4;
  onAction?: (id: string) => void;
}

const COLS = { 2: "grid-cols-2", 3: "grid-cols-2 sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" } as const;

/** A grid of big tap targets for the things people do most. Each tile shows an icon, label, optional hint and badge. */
const QuickActionsGrid = React.forwardRef<HTMLDivElement, QuickActionsGridProps>(({ actions, columns = 3, onAction, className, ...props }, ref) => (
  <div ref={ref} className={cn("grid gap-2", COLS[columns], className)} {...props}>
    {actions.map((a) => (
      <button key={a.id} type="button" disabled={a.disabled} onClick={() => onAction?.(a.id)} className="relative flex min-h-24 flex-col items-start justify-between rounded-md border border-border bg-card p-3 text-left transition-[transform,background-color] duration-150 hover:bg-muted/60 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40">
        <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-foreground">{a.icon}</span>
        <span><span className="block text-sm font-medium text-foreground">{a.label}</span>{a.hint && <span className="block text-xs text-muted-foreground">{a.hint}</span>}</span>
        {a.badge != null && a.badge > 0 && <span className="absolute right-2 top-2 min-w-5 rounded-full bg-primary px-1.5 text-center text-[11px] font-medium tabular-nums text-primary-foreground">{a.badge}<span className="sr-only"> pending</span></span>}
      </button>
    ))}
  </div>
));
QuickActionsGrid.displayName = "QuickActionsGrid";

export { QuickActionsGrid };
