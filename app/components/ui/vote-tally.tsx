"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface VoteOption {
  id: string | number;
  label: string;
  votes: number;
}

export interface VoteTallyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options?: VoteOption[];
  title?: string;
  question?: string;
  onChange?: (choice: string | number | null) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_OPTIONS: VoteOption[] = [
  { id: "a", label: "Friday", votes: 14 },
  { id: "b", label: "Saturday", votes: 22 },
  { id: "c", label: "Sunday", votes: 9 },
];

const VoteTally = React.forwardRef<HTMLDivElement, VoteTallyProps>(
  ({ className, options = DEFAULT_OPTIONS, title = "Pick a day", question = "When should we meet?", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [choice, setChoice] = React.useState<string | number | null>(null);

    const pick = (id: string | number) => {
      const next = choice === id ? null : id;
      setChoice(next);
      onChange?.(next);
    };

    const counted = options.map((o) => ({ ...o, n: o.votes + (choice === o.id ? 1 : 0) }));
    const total = counted.reduce((a, o) => a + o.n, 0);
    const top = Math.max(...counted.map((o) => o.n));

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{question}</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border" role="radiogroup" aria-label={title}>
          {counted.map((o) => {
            const on = choice === o.id;
            const pct = total ? Math.round((o.n / total) * 100) : 0;
            return (
              <li key={o.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => pick(o.id)}
                  className="flex w-full items-center gap-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={clsx(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                      on ? "border-foreground bg-foreground text-background" : "border-border text-transparent"
                    )}
                  >
                    {on && <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-xs sm:text-sm font-semibold text-foreground">{o.label}</span>
                      <span className={clsx("font-serif text-sm sm:text-base tabular-nums", o.n === top ? "text-primary" : "text-muted-foreground")}>{pct}%</span>
                    </span>
                    <span className="mt-1.5 block h-[2px] w-full bg-border" aria-hidden>
                      <motion.span
                        className="block h-full bg-foreground"
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                      />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-1 font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{total} votes</p>
      </div>
    );
  }
);
VoteTally.displayName = "VoteTally";

export { VoteTally };
export default VoteTally;
