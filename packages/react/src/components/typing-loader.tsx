"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export type TypingLoaderProps = LoaderBaseProps;

/** Chat bubble with bouncing dots. */
export const TypingLoader = React.forwardRef<HTMLDivElement, TypingLoaderProps>(
  ({ label = "Someone is typing", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("inline-flex h-8 items-center gap-[5px] rounded-2xl rounded-bl-sm border border-border bg-secondary px-3.5", className)}
        {...props}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block size-[7px] rounded-full bg-muted-foreground"
            animate={rm ? { y: 0 } : { y: [0, -5] }}
            transition={rm ? undefined : { ...springBouncy, stiffness: 420, damping: 12, repeat: Infinity, repeatType: "reverse", delay: i * 0.14 }}
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
TypingLoader.displayName = "TypingLoader";
