"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HoverPanel, focusRing } from "../lib/overlay-utils";

export interface RichTooltipItem {
  id: string;
  label: string;
  /** Keyboard shortcut shown inside the tooltip. */
  kbd?: string;
  icon: React.ReactNode;
}

export interface RichTooltipBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  items: readonly RichTooltipItem[];
  onSelect?: (id: string) => void;
  /** Accessible name of the toolbar. */
  label?: string;
}

/** A toolbar whose icon buttons explain themselves with a tooltip and shortcut. */
const RichTooltipBar = React.forwardRef<HTMLDivElement, RichTooltipBarProps>(({ items, onSelect, label = "Tools", className, ...props }, ref) => (
  <div ref={ref} role="toolbar" aria-label={label} className={cn("inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm", className)} {...props}>
    {items.map((it) => (
      <HoverPanel
        key={it.id}
        panelClassName="pointer-events-none whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-popover-foreground shadow-md"
        panel={
          <>
            {it.label}
            {it.kbd ? <kbd className="ml-1.5 rounded border border-border bg-muted px-1 text-[10px] text-muted-foreground">{it.kbd}</kbd> : null}
          </>
        }
        trigger={
          <button
            type="button"
            aria-label={it.label}
            onClick={() => onSelect?.(it.id)}
            className={cn("grid size-11 place-items-center rounded-lg text-muted-foreground transition-[background-color,color,transform] hover:bg-muted hover:text-foreground active:scale-95", focusRing)}
          >
            {it.icon}
          </button>
        }
      />
    ))}
  </div>
));
RichTooltipBar.displayName = "RichTooltipBar";

export { RichTooltipBar };
