"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SunburstLoaderProps extends LoaderBaseProps {
  /** Diameter in px. */
  size?: number;
  /** Number of rays. */
  rays?: number;
}

/** Tapered rays fading in a cascade. */
export const SunburstLoader = React.forwardRef<HTMLDivElement, SunburstLoaderProps>(
  ({ size = 56, rays = 12, label = "Loading", className, style, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("relative inline-block", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {Array.from({ length: rays }).map((_, i) => (
        <span
          key={i}
          className="absolute inset-0 animate-[goat-ray_1.2s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:opacity-60"
          style={{ rotate: `${(i * 360) / rays}deg`, animationDelay: `${(i * 1.2) / rays}s` }}
        >
          <span className="absolute left-1/2 top-0 -ml-0.5 block h-[28%] w-1 rounded-full bg-foreground" />
        </span>
      ))}
      <span className="sr-only">{label}</span>
    </div>
  )
);
SunburstLoader.displayName = "SunburstLoader";
