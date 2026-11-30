"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface FinishedGalleryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  craft?: string;
  finishedOn?: string;
  hoursSpent?: number;
}

/** Finished project gallery tile: cover, craft tag and hours spent. */
export const FinishedGalleryTile = React.forwardRef<HTMLDivElement, FinishedGalleryTileProps>(function FinishedGalleryTile(
  { className, title = "Granny square blanket", craft = "Crochet", finishedOn = "Nov 20", hoursSpent = 32, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-[170px] overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      <div className="flex aspect-square items-center justify-center bg-muted" aria-hidden="true">
        <InitialsAvatar name={title} size={40} className="rounded-md" />
      </div>
      <div className="p-2.5">
        <p className="break-words text-sm font-medium leading-tight text-foreground">{title}</p>
        <div className="mt-1 flex items-center justify-between gap-1">
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-medium text-primary">{craft}</span>
          <span className="text-[9px] tabular-nums text-muted-foreground">{hoursSpent}h</span>
        </div>
        <p className="mt-1 break-words text-[10px] text-muted-foreground">Finished {finishedOn}</p>
      </div>
    </div>
  );
});
