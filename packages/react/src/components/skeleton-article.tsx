"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export type SkeletonArticleProps = LoaderBaseProps;

/** Editorial text placeholder: kicker, two headline lines and body copy. */
export const SkeletonArticle = React.forwardRef<HTMLDivElement, SkeletonArticleProps>(
  ({ label = "Loading article", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("grid w-full max-w-66 gap-2", className)} {...props}>
      <div className={cn(shimmer, "h-1.5 w-[30%] rounded-full")} />
      <div className={cn(shimmer, "h-3.5 w-[85%] rounded-lg")} />
      <div className={cn(shimmer, "h-3.5 w-[60%] rounded-lg")} />
      <div className="h-2" />
      <div className={cn(shimmer, "h-2 w-[95%]")} />
      <div className={cn(shimmer, "h-2 w-full")} />
      <div className={cn(shimmer, "h-2 w-[90%]")} />
      <div className={cn(shimmer, "h-2 w-[40%]")} />
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonArticle.displayName = "SkeletonArticle";
