"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Chevron, useOutsidePress } from "../lib/use-dismiss";

export interface SplitButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The actions the user can choose between. */
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Runs when the main button is pressed, with the current action. */
  onAction?: (value: string) => void;
}

/** The main button runs the remembered action. The chevron changes which one that is. */
const SplitButton = React.forwardRef<HTMLDivElement, SplitButtonProps>(
  ({ options, value, defaultValue, onValueChange, onAction, className, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [inner, setInner] = React.useState(defaultValue ?? options[0]);
    const current = value ?? inner;
    const [open, setOpen] = React.useState(false);
    const reduce = useReducedMotion();
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    const inset = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground";
    return (
      <div ref={root} className={cn("relative inline-block", className)} onKeyDown={(e) => e.key === "Escape" && close()} {...props}>
        <div className="flex overflow-hidden rounded-xl bg-primary text-primary-foreground">
          <button type="button" onClick={() => onAction?.(current)} className={cn("min-h-11 px-4 text-sm font-medium transition-opacity duration-100 active:opacity-80", inset)}>
            {current}
          </button>
          <button
            type="button"
            aria-label="Choose action"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={cn("grid min-h-11 w-11 place-items-center border-l border-primary-foreground/30 transition-opacity duration-100 active:opacity-80", inset)}
          >
            <Chevron />
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              initial={reduce ? false : { opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: "top right" }}
              className="absolute right-0 top-full z-20 mt-1 w-48 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              {options.map((a) => (
                <button
                  key={a}
                  type="button"
                  role="menuitemradio"
                  aria-checked={a === current}
                  onClick={() => {
                    if (value === undefined) setInner(a);
                    onValueChange?.(a);
                    setOpen(false);
                  }}
                  className={cn("flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm hover:bg-muted", a === current && "font-semibold")}
                >
                  {a}
                  {a === current && <span aria-hidden>{"\u2022"}</span>}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
SplitButton.displayName = "SplitButton";

export { SplitButton };
