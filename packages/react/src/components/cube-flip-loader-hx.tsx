"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface CubeFlipLoaderPropsHx extends LoaderBaseProps {
  /** Tile edge length in px. */
  size?: number;
}

/** A 3D tile tumbling on springs. */
export const CubeFlipLoaderHx = React.forwardRef<HTMLDivElement, CubeFlipLoaderPropsHx>(
  ({ size = 40, label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative inline-flex items-center justify-center [perspective:400px]", className)}
        {...props}
      >
        <motion.div
          data-slot="tile"
          className="rounded-lg bg-linear-to-br from-primary to-primary/70 shadow-lg shadow-primary/30 inset-shadow-2xs inset-shadow-primary-foreground/35"
          style={{ width: size, height: size }}
          animate={rm ? { rotateX: 0, rotateY: 0 } : { rotateX: [0, -180], rotateY: [0, -180], scale: [1, 0.86] }}
          transition={
            rm
              ? undefined
              : {
                  rotateX: { ...springSoft, repeat: Infinity, repeatType: "reverse" },
                  rotateY: { ...springSoft, stiffness: 180, repeat: Infinity, repeatType: "reverse", delay: 0.4 },
                  scale: { ...springSoft, repeat: Infinity, repeatType: "reverse" },
                }
          }
        />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
CubeFlipLoaderHx.displayName = "CubeFlipLoaderHx";
