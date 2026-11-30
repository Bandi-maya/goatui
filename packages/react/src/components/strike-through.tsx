"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StrikeThroughProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onToggle"> {
  /** Text the line crosses out. */
  text: string;
  /** Controlled struck state. */
  struck?: boolean;
  /** Initial struck state when uncontrolled. */
  defaultStruck?: boolean;
  /** Called with the next state when the text is clicked. */
  onToggle?: (struck: boolean) => void;
}

/** A line animates across the text when the struck state toggles. */
const StrikeThrough = React.forwardRef<HTMLSpanElement, StrikeThroughProps>(
  ({ text, struck, defaultStruck = false, onToggle, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultStruck);
    const isStruck = struck ?? inner;

    const handleClick: React.MouseEventHandler<HTMLSpanElement> = (e) => {
      if (struck === undefined) setInner((v) => !v);
      onToggle?.(!isStruck);
      onClick?.(e);
    };

    return (
      <span
        ref={ref}
        role="checkbox"
        aria-checked={isStruck}
        aria-label={text}
        tabIndex={0}
        className={cn("relative inline-block cursor-pointer select-none", className)}
        onClick={handleClick}
        {...props}
      >
        <span aria-hidden="true" className={cn(isStruck && "text-muted-foreground")}>
          {text}
        </span>
        <motion.span
          aria-hidden="true"
          className="absolute left-0 right-0 top-1/2 h-[2px] origin-left -translate-y-1/2 rounded-full bg-destructive"
          initial={false}
          animate={{ scaleX: isStruck ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
        />
      </span>
    );
  }
);
StrikeThrough.displayName = "StrikeThrough";

export { StrikeThrough };
