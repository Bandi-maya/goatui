"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export type SkeletonProfileProps = LoaderBaseProps;

/** Identity block placeholder: avatar, name lines and three stat tiles. */
export const SkeletonProfile = React.forwardRef<HTMLDivElement, SkeletonProfileProps>(
  ({ label = "Loading profile", className, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("grid w-full max-w-66 grid-cols-[3rem_1fr] items-center gap-3", className)}
      {...props}
    >
      <div className={cn(shimmer, "size-12 rounded-full")} />
      <div className="grid gap-2">
        <div className={cn(shimmer, "h-2 w-[60%]")} />
        <div className={cn(shimmer, "h-2 w-[40%]")} />
      </div>
      <div className="col-span-full mt-1 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="grid justify-items-center gap-1.5 rounded-lg border border-border px-1 py-2">
            <div className={cn(shimmer, "h-2 w-[40%]")} />
            <div className={cn(shimmer, "h-2 w-[70%]")} />
          </div>
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonProfile.displayName = "SkeletonProfile";
