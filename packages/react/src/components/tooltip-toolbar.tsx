"use client";

import * as React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import { cn } from "../lib/utils";

export interface ToolbarTool {
  id: string;
  label: string;
  /** Shortcut hint shown in the tooltip, for example "Cmd D". */
  kbd?: string;
  icon: React.ReactNode;
}

export interface TooltipToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  tools: readonly ToolbarTool[];
  onSelect?: (id: string) => void;
  /** Hover delay before a tooltip opens, in ms. */
  delayDuration?: number;
}

/** Icon toolbar where every button has a rich tooltip with label and shortcut. */
const TooltipToolbar = React.forwardRef<HTMLDivElement, TooltipToolbarProps>(({ tools, onSelect, delayDuration = 150, className, ...props }, ref) => (
  <TooltipProvider delayDuration={delayDuration}>
    <div ref={ref} role="toolbar" aria-label="Tools" className={cn("inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm", className)} {...props}>
      {tools.map((t) => (
        <Tooltip key={t.id}>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={t.label}
              onClick={() => onSelect?.(t.id)}
              className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-[transform,background-color,color] hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.icon}
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <span className="flex items-center gap-2">
              {t.label}
              {t.kbd && <kbd className="rounded border border-border bg-muted px-1 text-[11px] text-muted-foreground">{t.kbd}</kbd>}
            </span>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
));
TooltipToolbar.displayName = "TooltipToolbar";

export { TooltipToolbar };
