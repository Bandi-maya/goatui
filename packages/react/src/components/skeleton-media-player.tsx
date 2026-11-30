"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export type SkeletonMediaPlayerProps = LoaderBaseProps;

/** 16:9 media placeholder with a play glyph and a scrub rail. */
export const SkeletonMediaPlayer = React.forwardRef<HTMLDivElement, SkeletonMediaPlayerProps>(
  ({ label = "Loading media", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("grid w-full max-w-66 gap-2", className)} {...props}>
      <div className={cn(shimmer, "grid aspect-video place-items-center rounded-xl")}>
        <span
          aria-hidden="true"
          className="ml-1 size-0 border-y-10 border-l-16 border-y-transparent border-l-background/85"
        />
      </div>
      <div className="grid gap-2">
        <div className={cn(shimmer, "h-1 w-full rounded-full")} />
        <div className="flex justify-between gap-4">
          <div className={cn(shimmer, "h-2 w-[30%]")} />
          <div className={cn(shimmer, "h-2 w-[15%]")} />
        </div>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonMediaPlayer.displayName = "SkeletonMediaPlayer";
