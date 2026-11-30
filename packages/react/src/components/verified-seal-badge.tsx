"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft } from "../lib/loader-utils";

export interface VerifiedSealBadgeProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Text that runs around the seal. Repeat it with separators for a clean loop. */
  ringText?: string;
  /** Accessible name. */
  label?: string;
}

/** Rotating text seal with a check that draws in. Press to replay. */
export const VerifiedSealBadge = React.forwardRef<HTMLButtonElement, VerifiedSealBadgeProps>(
  ({ ringText = "VERIFIED CREATOR · GOAT UI · MMXXVI · ", label = "Verified. Press to replay the animation.", className, onClick, ...props }, ref) => {
    const rm = useReducedMotion();
    const [k, setK] = React.useState(0);
    const uid = React.useId().replace(/:/g, "");
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={cn("size-28 appearance-none rounded-full border-0 bg-transparent p-0 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        onClick={(e) => {
          setK((v) => v + 1);
          onClick?.(e);
        }}
        {...props}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true" className="size-full">
          <defs>
            <path id={`${uid}-c`} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <g className={cn("origin-center [transform-box:fill-box]", !rm && "animate-[goat-spin_24s_linear_infinite]")}>
            <text className="fill-current text-[9px] font-semibold tracking-widest">
              <textPath href={`#${uid}-c`} startOffset="0" textLength="272" lengthAdjust="spacing">
                {ringText}
              </textPath>
            </text>
          </g>
          <motion.circle key={`r${k}`} cx="60" cy="60" r="30" className="fill-primary" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={springSoft} style={{ transformOrigin: "60px 60px" }} />
          <motion.path
            key={`p${k}`}
            d="M46 61 L56 71 L75 49"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-primary-foreground"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : 0.18, ease: [0.3, 1, 0.4, 1] }}
          />
        </svg>
      </button>
    );
  }
);
VerifiedSealBadge.displayName = "VerifiedSealBadge";
