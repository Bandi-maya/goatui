"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

export interface FanSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** Options spring out in a fan above the button. Escape closes it. */
const FanSelect = React.forwardRef<HTMLDivElement, FanSelectProps>(
  ({ options, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]);
    const current = value ?? inner;
    const [open, setOpen] = React.useState(false);
    const reduce = useReducedMotion();
    const n = options.length;
    const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
    return (
      <div ref={ref} className={cn("relative h-[200px] w-64", className)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} {...props}>
        {options.map((o, i) => {
          const a = (-90 + (i - (n - 1) / 2) * 50) * (Math.PI / 180);
          const on = o === current;
          return (
            <motion.button
              key={o}
              type="button"
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              onClick={() => {
                if (value === undefined) setInner(o);
                onValueChange?.(o);
                setOpen(false);
              }}
              className={cn(
                "absolute left-1/2 top-[150px] grid min-h-11 min-w-16 place-items-center rounded-full border px-4 text-sm font-medium",
                ring,
                on ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-foreground"
              )}
              style={{ marginLeft: -32, marginTop: -22, pointerEvents: open ? "auto" : "none" }}
              initial={false}
              animate={{ x: open ? Math.cos(a) * 108 : 0, y: open ? Math.sin(a) * 104 : 0, opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32, delay: open ? i * 0.025 : 0 }}
            >
              {o}
            </motion.button>
          );
        })}
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((x) => !x)}
          className={cn("absolute left-1/2 top-[150px] -ml-14 -mt-[22px] flex min-h-11 w-28 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97]", ring)}
        >
          {current}
          <motion.span animate={{ rotate: open ? 180 : 0 }}>
            <Chevron size={12} />
          </motion.span>
        </button>
      </div>
    );
  }
);
FanSelect.displayName = "FanSelect";

export { FanSelect };
