"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export type SkeletonCardProps = LoaderBaseProps;

/** Shimmer card placeholder: media block plus three text lines. */
export const SkeletonCard = React.forwardRef<HTMLDivElement, SkeletonCardProps>(
  ({ label = "Loading card content", className, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("w-full max-w-60 overflow-hidden rounded-xl border border-border bg-card", className)}
      {...props}
    >
      <div className={cn(shimmer, "h-22 rounded-none")} />
      <div className="grid gap-2 p-3">
        <div className={cn(shimmer, "h-2 w-[70%]")} />
        <div className={cn(shimmer, "h-2 w-[95%]")} />
        <div className={cn(shimmer, "h-2 w-[45%]")} />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonCard.displayName = "SkeletonCard";
