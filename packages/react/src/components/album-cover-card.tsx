"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Album cover with title and photo/video counts. */
export interface AlbumCoverCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  photoCount?: number;
  videoCount?: number;
  updatedLabel?: string;
}

export const AlbumCoverCard = React.forwardRef<HTMLDivElement, AlbumCoverCardProps>(
  function AlbumCoverCard(
    {
      className,
      title = "Goa trip",
      photoCount = 248,
      videoCount = 12,
      updatedLabel = "Updated 2d ago",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div aria-hidden="true" className="h-28 w-full bg-gradient-to-br from-primary/30 via-warning/20 to-success/30" />
        <div className="p-3 sm:p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="truncate font-serif text-lg text-foreground">{title}</h4>
            <span className="shrink-0 text-[11px] text-muted-foreground">{updatedLabel}</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            {photoCount.toLocaleString("en-IN")} photos · {videoCount} videos
          </p>
        </div>
      </div>
    );
  }
);

export default AlbumCoverCard;
