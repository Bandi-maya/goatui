"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface BlobMorphLoaderPropsHx extends LoaderBaseProps {
  /** Width and height in px. */
  size?: number;
}

/** Elastic morphing blob with a token gradient. */
export const BlobMorphLoaderHx = React.forwardRef<HTMLDivElement, BlobMorphLoaderPropsHx>(
  ({ size = 56, label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("relative inline-flex items-center justify-center", className)} {...props}>
        <motion.div
          data-slot="blob"
          className="bg-linear-to-br from-primary to-primary/60 shadow-lg shadow-primary/30"
          style={{ width: size, height: size }}
          animate={
            rm
              ? { borderRadius: "42% 58% 55% 45% / 48% 44% 56% 52%" }
              : {
                  borderRadius: ["42% 58% 55% 45% / 48% 44% 56% 52%", "58% 42% 40% 60% / 42% 58% 44% 56%"],
                  rotate: [0, 160],
                  scale: [1, 1.08],
                }
          }
          transition={
            rm
              ? undefined
              : {
                  borderRadius: { duration: 2.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
                  rotate: { ...springSoft, repeat: Infinity, repeatType: "reverse" },
                  scale: { ...springSoft, repeat: Infinity, repeatType: "reverse" },
                }
          }
        />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
BlobMorphLoaderHx.displayName = "BlobMorphLoaderHx";
