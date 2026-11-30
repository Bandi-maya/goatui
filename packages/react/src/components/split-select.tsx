"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";

export interface SplitSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  actions?: string[];
  /** Index of the action the main button runs. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  /** Runs when the main button is pressed. */
  onRun?: (action: string, index: number) => void;
}

const DEMO_ACTIONS = ["Send gallery", "Send invoice", "Send contract"];

/** Split button: the main half runs the remembered action, the chevron half changes it. Migration of gallery SelectBatchFQ SplitSelect. */
const SplitSelect = React.forwardRef<HTMLDivElement, SplitSelectProps>(
  ({ actions = DEMO_ACTIONS, value, defaultValue = 0, onValueChange, onRun, className, ...props }, ref) => {
    const [sel, setSel] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [log, setLog] = React.useState("Nothing sent yet");
    const box = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    useOutsidePress(box, open, () => setOpen(false));
    return (
      <div ref={ref} className={cn("inline-flex flex-col items-center gap-3", className)} {...props}>
        <div ref={box} className="relative">
          <div className="flex overflow-hidden rounded-xl bg-primary text-primary-foreground">
            <button
              type="button"
              onClick={() => {
                setLog(`${actions[sel]}: done`);
                onRun?.(actions[sel], sel);
              }}
              className={cn(
                "min-h-11 px-4 text-sm font-medium transition-opacity duration-100 active:opacity-80",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground"
              )}
            >
              {actions[sel]}
            </button>
            <button
              type="button"
              aria-label="Choose action"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "grid min-h-11 w-11 place-items-center border-l border-primary-foreground/30 transition-opacity duration-100 active:opacity-80",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground"
              )}
            >
              <ChevronDownIcon size={14} />
            </button>
          </div>
          <AnimatePresence>
            {open ? (
              <motion.div
                role="menu"
                initial={reduce ? false : { opacity: 0, y: -4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                style={{ transformOrigin: "top right" }}
                className="absolute right-0 top-full z-20 mt-1.5 w-[190px] rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
              >
                {actions.map((a, k) => (
                  <button
                    key={a}
                    type="button"
                    role="menuitemradio"
                    aria-checked={k === sel}
                    onClick={() => {
                      setSel(k);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm text-foreground hover:bg-muted",
                      k === sel && "font-semibold",
                      FOCUS_RING
                    )}
                  >
                    {a}
                    {k === sel ? <span aria-hidden>&bull;</span> : null}
                  </button>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {log}
        </p>
      </div>
    );
  }
);
SplitSelect.displayName = "SplitSelect";

export { SplitSelect };
