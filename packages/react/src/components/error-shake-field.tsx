"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ErrorShakeFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Error message; the field shakes whenever a new one arrives. */
  error?: string;
  children: React.ReactNode;
}

/** Wraps a form field and shakes it when an error lands; the message is announced politely. */
const ErrorShakeField = React.forwardRef<HTMLDivElement, ErrorShakeFieldProps>(
  ({ error, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [shaking, setShaking] = React.useState(false);
    const prev = React.useRef<string | undefined>(undefined);

    React.useEffect(() => {
      if (error && error !== prev.current && !reduce) setShaking(true);
      prev.current = error;
    }, [error, reduce]);

    return (
      <div ref={ref} className={cn(className)} {...props}>
        <motion.div
          animate={shaking ? { x: [0, -8, 8, -6, 6, -3, 0] } : { x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onAnimationComplete={() => setShaking(false)}
        >
          {children}
        </motion.div>
        {error ? (
          <p role="alert" className="mt-1.5 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);
ErrorShakeField.displayName = "ErrorShakeField";

export { ErrorShakeField };
