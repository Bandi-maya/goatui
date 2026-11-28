"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface MethodStep {
  id: string | number;
  text: string;
  time?: string;
}

export interface MethodStepsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps?: MethodStep[];
  title?: string;
  subtitle?: string;
  onChange?: (done: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_STEPS: MethodStep[] = [
  { id: 1, text: "Salt the water and boil.", time: "8 min" },
  { id: 2, text: "Cook the pasta until al dente.", time: "10 min" },
  { id: 3, text: "Toss with oil and pepper.", time: "2 min" },
  { id: 4, text: "Finish with grated cheese." },
];

const MethodSteps = React.forwardRef<HTMLDivElement, MethodStepsProps>(
  ({ className, steps = DEFAULT_STEPS, title = "Method", subtitle = "Cacio e pepe", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [done, setDone] = React.useState(0);

    const go = (n: number) => {
      setDone(n);
      onChange?.(n);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {done}/{steps.length}
          </span>
        </div>

        <ol className="mt-1 divide-y divide-dashed divide-border">
          {steps.map((s, i) => {
            const isDone = i < done;
            const isNow = i === done;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-current={isNow ? "step" : undefined}
                  onClick={() => go(isDone ? i : i + 1)}
                  className="flex w-full items-start gap-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={clsx(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border font-serif text-xs tabular-nums transition-colors duration-150",
                      isDone ? "border-foreground bg-foreground text-background" : isNow ? "border-primary text-primary" : "border-border text-muted-foreground"
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <motion.span
                      animate={{ opacity: isDone ? 0.45 : 1 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }}
                      className={clsx("block text-sm text-foreground", isDone && "line-through")}
                    >
                      {s.text}
                    </motion.span>
                    {s.time && <span className="mt-0.5 block text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{s.time}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
MethodSteps.displayName = "MethodSteps";

export { MethodSteps };
export default MethodSteps;
