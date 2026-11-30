"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface CoinLoaderProps extends LoaderBaseProps {
  /** Coin diameter in px. */
  size?: number;
  /** Glyph on the face. */
  symbol?: string;
}

/** Flipping coin with a synced floor shadow. */
export const CoinLoader = React.forwardRef<HTMLDivElement, CoinLoaderProps>(
  ({ size = 44, symbol = "₹", label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("inline-flex flex-col items-center gap-2 [perspective:300px]", className)} {...props}>
        <motion.div
          data-slot="coin"
          className="grid place-items-center rounded-full border-[3px] border-warning bg-warning/80 [transform-style:preserve-3d]"
          style={{ width: size, height: size }}
          animate={rm ? { rotateY: 0, y: 0 } : { rotateY: [0, 360], y: [0, -14] }}
          transition={
            rm
              ? undefined
              : {
                  rotateY: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                  y: { ...springBouncy, repeat: Infinity, repeatType: "reverse" },
                }
          }
        >
          <span aria-hidden="true" className="text-xl font-extrabold text-foreground/80">
            {symbol}
          </span>
        </motion.div>
        <motion.span
          className="block h-2 w-9 rounded-full bg-foreground/35 blur-[2px]"
          animate={rm ? { scaleX: 1, opacity: 0.28 } : { scaleX: [1, 0.55], opacity: [0.28, 0.12] }}
          transition={rm ? undefined : { ...springSoft, repeat: Infinity, repeatType: "reverse" }}
          aria-hidden="true"
        />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
CoinLoader.displayName = "CoinLoader";
