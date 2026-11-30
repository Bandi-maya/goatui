"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuickToggle { id: string; label: string; /** Short state text under the label when on, for example Home WiFi. */ detail?: string; on?: boolean; icon?: React.ReactNode }

export interface QuickToggleGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  toggles: readonly QuickToggle[];
  columns?: 2 | 3 | 4;
  onTileToggle?: (id: string, on: boolean) => void;
}

/** Quick settings as a grid of toggle tiles. Each tile is a switch button: on is filled with the word On, off is outlined with the word Off. The state is a word and a fill, never a colour. */
const QuickToggleGrid = React.forwardRef<HTMLDivElement, QuickToggleGridProps>(({ toggles, columns = 3, onTileToggle, className, ...props }, ref) => {
  const [state, setState] = React.useState<Record<string, boolean>>(() => Object.fromEntries(toggles.map((t) => [t.id, !!t.on])));
  return (
    <div ref={ref} role="group" aria-label="Quick settings" className={cn("grid w-full max-w-sm gap-2", columns === 2 ? "grid-cols-2" : columns === 4 ? "grid-cols-4" : "grid-cols-3", className)} {...props}>
      {toggles.map((t) => {
        const on = state[t.id];
        return (
          <button key={t.id} type="button" role="switch" aria-checked={on} onClick={() => { setState({ ...state, [t.id]: !on }); onTileToggle?.(t.id, !on); }} className={cn("flex min-h-20 flex-col items-start justify-between rounded-md border-2 border-foreground p-2 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none", on ? "bg-foreground text-background" : "bg-card text-foreground")}>
            <span aria-hidden className="h-5 w-5">{t.icon}</span>
            <span className="w-full"><span className="block break-words text-sm font-semibold leading-tight">{t.label}</span><span className="block truncate text-xs">{on ? t.detail ?? "On" : "Off"}</span></span>
          </button>
        );
      })}
    </div>
  );
});
QuickToggleGrid.displayName = "QuickToggleGrid";

export { QuickToggleGrid };
