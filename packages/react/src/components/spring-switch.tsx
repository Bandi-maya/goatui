"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface SpringSwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "children"> {
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** "squish" stretches the thumb with its velocity. */
  variant?: "classic" | "squish";
  /** Accessible name; required when there is no visible label. */
  "aria-label"?: string;
}

const TRACK_W = { classic: 52, squish: 54 } as const;
const HEIGHT = 32;
const PAD = 3;
const THUMB = HEIGHT - PAD * 2 - 2;

/** Capsule switch whose thumb moves on a spring and respects reduced motion. */
const SpringSwitch = React.forwardRef<HTMLButtonElement, SpringSwitchProps>(
  (
    { checked, defaultChecked = false, onCheckedChange, variant = "classic", className, style, disabled, onClick, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    const width = TRACK_W[variant];
    const travel = width - THUMB - PAD * 2 - 2;
    const reduce = useReducedMotion();
    const x = useMotionValue(on ? travel : 0);
    const scaleX = useSpring(1, { stiffness: 400, damping: 18 });
    const prev = React.useRef(x.get());

    React.useEffect(() => {
      const target = on ? travel : 0;
      if (reduce) {
        x.jump(target);
        return;
      }
      const controls = animate(x, target, { type: "spring", stiffness: 520, damping: 30, mass: 0.7 });
      return () => controls.stop();
    }, [on, travel, reduce, x]);

    React.useEffect(() => {
      if (variant !== "squish" || reduce) return;
      return x.on("change", (v) => {
        const velocity = Math.abs(v - prev.current);
        prev.current = v;
        scaleX.set(Math.min(1 + velocity * 0.06, 1.45));
      });
    }, [variant, reduce, x, scaleX]);

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={on}
        data-state={on ? "checked" : "unchecked"}
        disabled={disabled}
        className={cn(
          "relative inline-flex shrink-0 cursor-pointer rounded-full border border-border bg-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-transparent data-[state=checked]:bg-primary",
          className
        )}
        style={{ width, height: HEIGHT, touchAction: "manipulation", ...style }}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (checked === undefined) setInner(!on);
          onCheckedChange?.(!on);
        }}
        {...props}
      >
        <motion.span
          aria-hidden
          className="absolute rounded-full bg-card shadow-md"
          style={{ top: PAD, left: PAD, width: THUMB, height: THUMB, x, scaleX: variant === "squish" ? scaleX : 1 }}
          whileTap={variant === "classic" && !reduce ? { scale: 0.88 } : undefined}
        />
      </button>
    );
  }
);
SpringSwitch.displayName = "SpringSwitch";

export { SpringSwitch };
