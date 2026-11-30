"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HeartBurstButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onToggle"> {
  /** Controlled liked state; omit for uncontrolled. */
  liked?: boolean;
  defaultLiked?: boolean;
  onToggle?: (liked: boolean) => void;
  /** Spark offsets radiating from the heart, as [x, y] px pairs. */
  sparkOffsets?: ReadonlyArray<readonly [number, number]>;
}

const DEFAULT_SPARKS: ReadonlyArray<readonly [number, number]> = [
  [-22, -14],
  [20, -18],
  [-16, 16],
  [22, 12],
];

const Heart = ({ filled }: { filled: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"
    fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5.1 5 7.8 5c1.7 0 3.2.8 4.2 2.1C13 5.8 14.5 5 16.2 5 18.9 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z" />
  </svg>
);

/** A like button that answers with a burst ring and sparks. */
const HeartBurstButton = React.forwardRef<HTMLButtonElement, HeartBurstButtonProps>(
  (
    { liked, defaultLiked = false, onToggle, sparkOffsets = DEFAULT_SPARKS, className, onClick, "aria-label": ariaLabel, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultLiked);
    const on = liked !== undefined ? liked : inner;
    const [burstKey, setBurstKey] = React.useState(0);

    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      const next = !on;
      if (liked === undefined) setInner(next);
      if (next) setBurstKey((k) => k + 1);
      onToggle?.(next);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        aria-label={ariaLabel ?? (on ? "Unlike" : "Like")}
        className={cn(
          "relative grid h-11 w-11 place-items-center rounded-full border bg-card transition-colors duration-200",
          on ? "border-primary/40 text-primary" : "border-border text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onClick={toggle}
        {...props}
      >
        <motion.span
          key={`h-${burstKey}`}
          animate={reduce ? {} : { scale: on ? [1, 1.25, 1] : 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid place-items-center"
        >
          <Heart filled={on} />
        </motion.span>
        {on && !reduce ? (
          <motion.span
            key={`r-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[3px] rounded-full border-2 border-primary/60"
            initial={{ opacity: 0.9, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
          />
        ) : null}
        {on && !reduce
          ? sparkOffsets.map(([sx, sy], i) => (
              <motion.span
                key={`s-${burstKey}-${i}`}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-1 w-1 rounded-sm bg-primary"
                initial={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
                animate={{ opacity: 0, x: `calc(-50% + ${sx}px)`, y: `calc(-50% + ${sy}px)`, scale: 0.4 }}
                transition={{ duration: 0.55, ease: [0.15, 0.8, 0.35, 1] }}
              />
            ))
          : null}
      </button>
    );
  }
);
HeartBurstButton.displayName = "HeartBurstButton";

export { HeartBurstButton };
