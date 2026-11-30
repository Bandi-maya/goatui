"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SlideBarLoaderProps extends LoaderBaseProps {
  /** Track width in px. */
  width?: number;
  /** Capsule width in px. */
  capsule?: number;
}

/** Indeterminate capsule gliding on a track. */
export const SlideBarLoader = React.forwardRef<HTMLDivElement, SlideBarLoaderProps>(
  ({ width = 168, capsule = 56, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={label}
        className={cn("relative h-1.5 overflow-hidden rounded-full bg-muted", className)}
        style={{ width, ...style }}
        {...props}
      >
        <motion.span
          className="absolute inset-y-0 left-0 block rounded-full bg-primary"
          style={{ width: capsule }}
          animate={rm ? { x: (width - capsule) / 2 } : { x: [0, width - capsule] }}
          transition={rm ? undefined : { ...springSoft, stiffness: 140, damping: 18, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>
    );
  }
);
SlideBarLoader.displayName = "SlideBarLoader";
