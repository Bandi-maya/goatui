"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export type DrawnCheckedState = boolean | "indeterminate";

export interface DrawnCheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "children"> {
  checked?: DrawnCheckedState;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** "round" suits todo lists. */
  shape?: "square" | "round";
  /** Box size in px. Default 22. */
  size?: number;
}

/** Tick path that strokes in. Path length animates, nothing else. */
export function DrawTick({ on, size = 14 }: { on: boolean; size?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <motion.path
        d="M3 8.5l3.2 3.2L13 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
      />
    </svg>
  );
}

function Fill({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="absolute inset-0 rounded-[inherit] bg-primary"
      initial={false}
      animate={{ scale: on ? 1 : 0 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 30, mass: 0.7 }}
    />
  );
}

/** The visual box shared by DrawnCheckbox and CheckboxCard. */
export function CheckMark({ state, size = 14 }: { state: DrawnCheckedState; size?: number }) {
  const on = state !== false;
  return (
    <>
      <Fill on={on} />
      <span className="relative z-10 flex items-center justify-center text-primary-foreground">
        {state === "indeterminate" ? (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        ) : (
          <DrawTick on={state === true} size={size} />
        )}
      </span>
    </>
  );
}

/** Checkbox with a spring fill and a drawn tick. Supports an indeterminate state. */
const DrawnCheckbox = React.forwardRef<HTMLButtonElement, DrawnCheckboxProps>(
  ({ checked, defaultChecked = false, onCheckedChange, shape = "square", size = 22, className, style, onClick, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const state: DrawnCheckedState = checked ?? inner;
    const on = state !== false;
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={state === "indeterminate" ? "mixed" : state}
        data-state={state === "indeterminate" ? "indeterminate" : state ? "checked" : "unchecked"}
        className={cn(
          "relative inline-grid shrink-0 place-items-center border bg-card transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
          shape === "round" ? "rounded-full" : "rounded-md",
          on ? "border-transparent" : "border-input hover:border-primary/60",
          className
        )}
        style={{ width: size, height: size, ...style }}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          const next = state !== true;
          if (checked === undefined) setInner(next);
          onCheckedChange?.(next);
        }}
        {...props}
      >
        <CheckMark state={state} size={Math.round(size * 0.64)} />
      </button>
    );
  }
);
DrawnCheckbox.displayName = "DrawnCheckbox";

export { DrawnCheckbox };
