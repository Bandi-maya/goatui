"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface BounceBallLoaderPropsHx extends LoaderBaseProps {
  /** Ball diameter in px. */
  size?: number;
}

/** Squash-and-stretch spring bounce with a floor shadow. */
export const BounceBallLoaderHx = React.forwardRef<HTMLDivElement, BounceBallLoaderPropsHx>(
  ({ size = 28, label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("inline-flex h-21 flex-col items-center justify-end gap-1", className)} {...props}>
        <motion.span
          data-slot="ball"
          className="block rounded-full bg-linear-to-br from-primary/70 to-primary shadow-inner"
          style={{ width: size, height: size }}
          animate={rm ? { y: 0, scaleX: 1, scaleY: 1 } : { y: [0, -44], scaleX: [1.18, 0.92], scaleY: [0.82, 1.1] }}
          transition={rm ? undefined : { ...springBouncy, stiffness: 380, damping: 13, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.span
          className="block h-1.5 w-7.5 rounded-full bg-foreground/30 blur-[2px]"
          animate={rm ? { scaleX: 1, opacity: 0.3 } : { scaleX: [1, 0.5], opacity: [0.3, 0.1] }}
          transition={rm ? undefined : { ...springSoft, repeat: Infinity, repeatType: "reverse" }}
          aria-hidden="true"
        />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
BounceBallLoaderHx.displayName = "BounceBallLoaderHx";
