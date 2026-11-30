"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface RailItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export interface CollapsibleRailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: RailItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  toggleLabel?: string;
  header?: React.ReactNode;
}

/** Sidebar that folds down to an icon rail. Collapsed items keep their name as the accessible label and a tooltip title. */
const CollapsibleRail = React.forwardRef<HTMLElement, CollapsibleRailProps>(
  ({ items, value, defaultValue, onValueChange, collapsed, defaultCollapsed = false, onCollapsedChange, toggleLabel = "Toggle sidebar", header, className, ...props }, ref) => {
    const [cur, setCur] = React.useState(defaultValue ?? items[0]?.id);
    const [fold, setFold] = React.useState(defaultCollapsed);
    const active = value ?? cur;
    const isFold = collapsed ?? fold;
    return (
      <nav ref={ref} aria-label="Sidebar" data-collapsed={isFold} className={cn("flex flex-col gap-1 border-r border-border bg-card p-2 text-card-foreground transition-[width] duration-200 motion-reduce:transition-none", isFold ? "w-14" : "w-56", className)} {...props}>
        <div className={cn("flex items-center gap-2 px-1 pb-2", isFold ? "justify-center" : "justify-between")}>
          {!isFold && header ? <div className="min-w-0 truncate text-sm font-semibold">{header}</div> : null}
          <button type="button" aria-label={toggleLabel} aria-expanded={!isFold} onClick={() => { setFold(!isFold); onCollapsedChange?.(!isFold); }} className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{isFold ? "»" : "«"}</button>
        </div>
        {items.map((it) => (
          <button key={it.id} type="button" title={it.label} aria-label={it.label} aria-current={it.id === active ? "page" : undefined} onClick={() => { setCur(it.id); onValueChange?.(it.id); }}
            className={cn("relative flex items-center gap-3 rounded-md px-2.5 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isFold && "justify-center", it.id === active ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted/60")}>
            <span aria-hidden className="w-5 text-center">{it.icon}</span>
            {!isFold ? <span className="min-w-0 flex-1 truncate text-left">{it.label}</span> : null}
            {it.badge ? <span data-badge className={cn("rounded-full bg-primary px-1.5 text-[10px] font-medium leading-4 text-primary-foreground", isFold && "absolute right-1 top-1")}>{it.badge > 99 ? "99+" : it.badge}</span> : null}
          </button>
        ))}
      </nav>
    );
  }
);
CollapsibleRail.displayName = "CollapsibleRail";
export { CollapsibleRail };
