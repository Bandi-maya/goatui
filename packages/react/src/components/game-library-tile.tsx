"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface GameLibraryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  playtimeHrs?: number;
  lastPlayed?: string;
  installed?: boolean;
}

/** Game library tile: cover initials, playtime, last played, install state. */
export const GameLibraryTile = React.forwardRef<HTMLDivElement, GameLibraryTileProps>(function GameLibraryTile(
  { className, title = "Elden Ring", playtimeHrs = 214, lastPlayed = "2 days ago", installed = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-[160px] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-muted" aria-hidden="true">
        <InitialsAvatar name={title} size={36} className="rounded-md" />
      </div>
      <p className="mt-2 break-words text-sm font-medium text-foreground">{title}</p>
      <p className="break-words text-xs tabular-nums text-muted-foreground">{playtimeHrs} hrs</p>
      <div className="mt-0.5 flex items-center justify-between gap-1 text-[10px] text-muted-foreground">
        <span className="break-words">{installed ? "Installed" : "Not installed"}</span>
        <span className="shrink-0">{lastPlayed}</span>
      </div>
    </div>
  );
});
