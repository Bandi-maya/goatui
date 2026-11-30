"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AppIcon { id: string; label: string; /** One or two letters shown on the tile. */ glyph: string; /** Unread badge count. */ badge?: number }

export interface AppIconGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  apps: readonly AppIcon[];
  columns?: 3 | 4 | 5;
  onOpen?: (id: string) => void;
}

/** A home screen grid of app shortcuts. A rounded square tile with letters, the label below, and a count badge written as a number. Each tile is a button with the badge in its name. */
const AppIconGrid = React.forwardRef<HTMLDivElement, AppIconGridProps>(({ apps, columns = 4, onOpen, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label="Apps" className={cn("grid w-full max-w-sm gap-x-2 gap-y-3 rounded-md border border-border bg-card p-3", columns === 3 ? "grid-cols-3" : columns === 5 ? "grid-cols-5" : "grid-cols-4", className)} {...props}>
    {apps.map((a) => (
      <button key={a.id} type="button" aria-label={a.badge ? `${a.label}, ${a.badge} unread` : a.label} onClick={() => onOpen?.(a.id)} className="flex min-w-0 flex-col items-center gap-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-md border-2 border-foreground text-base font-semibold text-foreground active:bg-foreground active:text-background">{a.glyph}{!!a.badge && <span aria-hidden className="absolute -right-2 -top-2 min-w-5 rounded-md bg-foreground px-1 text-center text-xs font-semibold tabular-nums text-background">{a.badge > 99 ? "99+" : a.badge}</span>}</span>
        <span aria-hidden className="w-full truncate text-center text-xs text-foreground">{a.label}</span>
      </button>
    ))}
  </div>
));
AppIconGrid.displayName = "AppIconGrid";

export { AppIconGrid };
