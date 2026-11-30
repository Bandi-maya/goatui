"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface LoadingMorphButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSubmit"> {
  /** Milliseconds the mock load runs before the success state. Ignored when `loading` is controlled. */
  duration?: number;
  /** Controlled loading state; omit for the built-in demo cycle. */
  loading?: boolean;
  loadingLabel?: string;
  successLabel?: string;
  /** Called after the built-in cycle reaches success. */
  onComplete?: () => void;
  children?: React.ReactNode;
}

const Spinner = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" className="animate-spin motion-reduce:animate-none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
    <path d="M14.5 8a6.5 6.5 0 0 0-6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8.5l3.5 3.5L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A submit-style button that morphs idle -> spinner -> success check. */
const LoadingMorphButton = React.forwardRef<HTMLButtonElement, LoadingMorphButtonProps>(
  (
    {
      duration = 1800,
      loading,
      loadingLabel = "Working",
      successLabel = "Done",
      onComplete,
      className,
      children = "Save changes",
      onClick,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [phase, setPhase] = React.useState<"idle" | "loading" | "success">("idle");
    const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
    React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const controlled = loading !== undefined;
    const effective = controlled ? (loading ? "loading" : "idle") : phase;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (controlled || effective !== "idle") return;
      setPhase("loading");
      timers.current.push(
        setTimeout(() => {
          setPhase("success");
          onComplete?.();
          timers.current.push(setTimeout(() => setPhase("idle"), 1600));
        }, duration)
      );
    };

    return (
      <motion.button
        ref={ref}
        type="button"
        layout={!reduce}
        disabled={effective === "loading"}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground",
          "disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onClick={handleClick}
        {...(props as object)}
      >
        {effective === "loading" ? (
          <>
            <Spinner /> {loadingLabel}&hellip;
          </>
        ) : effective === "success" ? (
          <>
            <Check /> {successLabel}
          </>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);
LoadingMorphButton.displayName = "LoadingMorphButton";

export { LoadingMorphButton };
