"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const pad2 = (n: number) => String(n).padStart(2, "0");

export interface ExpandPanel {
  title: string;
  description?: string;
  image?: React.ReactNode;
}

export interface ExpandPanelsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  panels: readonly ExpandPanel[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Horizontal panels that flex open on a spring; the copy fades in once there is room. */
const ExpandPanels = React.forwardRef<HTMLDivElement, ExpandPanelsProps>(
  ({ panels, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = index ?? inner;
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const go = (n: number) => {
      const t = Math.min(panels.length - 1, Math.max(0, n));
      if (index === undefined) setInner(t);
      if (t !== idx) onIndexChange?.(t);
      refs.current[t]?.focus();
    };
    const T = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 260, damping: 30 } as const);
    return (
      <div ref={ref} className={cn("w-full max-w-2xl", className)} {...props}>
        <div
          role="group"
          aria-label={ariaLabel}
          className="flex h-64 gap-2"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(idx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(idx - 1);
            }
          }}
        >
          {panels.map((pn, i) => {
            const on = i === idx;
            return (
              <motion.button
                key={pn.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                aria-expanded={on}
                onClick={() => go(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && go(i)}
                initial={false}
                animate={{ flexGrow: on ? 6 : 1 }}
                transition={T}
                className="relative min-w-12 basis-0 overflow-hidden rounded-xl border border-border bg-secondary text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="absolute inset-0 [&>*]:h-full [&>*]:w-full [&>*]:object-cover" aria-hidden="true">
                  {pn.image}
                </span>
                <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
                <span
                  className={cn("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-widest text-white [writing-mode:vertical-rl]", on && "opacity-0")}
                  aria-hidden="true"
                >
                  {pn.title}
                </span>
                <motion.span
                  className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4"
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : 12 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 26, delay: on ? 0.08 : 0 }}
                >
                  <i className="text-xs tabular-nums not-italic text-white/70">{pad2(i + 1)}</i>
                  <b className="text-base font-bold text-white">{pn.title}</b>
                  {pn.description && <small className="text-sm text-white/80">{pn.description}</small>}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }
);
ExpandPanels.displayName = "ExpandPanels";

export { ExpandPanels };
