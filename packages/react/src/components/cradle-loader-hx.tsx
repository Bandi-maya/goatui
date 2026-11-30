"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface CradleLoaderPropsHx extends LoaderBaseProps {
  /** Seconds for one full swing cycle. */
  period?: number;
}

/** Newton's cradle: end balls swing on springs. */
export const CradleLoaderHx = React.forwardRef<HTMLDivElement, CradleLoaderPropsHx>(
  ({ period = 1.6, label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("flex h-14 items-start gap-0.5", className)} {...props}>
        {[0, 1, 2, 3, 4].map((i) => {
          const left = i === 0;
          const right = i === 4;
          return (
            <motion.span
              key={i}
              className="relative block h-13 w-3.5 origin-top"
              animate={rm ? { rotate: 0 } : left ? { rotate: [-32, 0] } : right ? { rotate: [0, 32] } : { rotate: 0 }}
              transition={
                rm || (!left && !right)
                  ? undefined
                  : { ...springSoft, stiffness: 200, damping: 14, repeat: Infinity, repeatType: "reverse", delay: right ? period / 2 : 0 }
              }
            >
              <i className="absolute left-1/2 top-0 -ml-px block h-8.5 w-0.5 bg-muted-foreground/50" />
              <i className="absolute bottom-0 left-0 block size-3.5 rounded-full bg-linear-to-br from-muted-foreground/60 to-foreground/80 shadow-sm" />
            </motion.span>
          );
        })}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
CradleLoaderHx.displayName = "CradleLoaderHx";
