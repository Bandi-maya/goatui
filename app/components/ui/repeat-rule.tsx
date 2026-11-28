"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

export type RecurrenceFreq = "day" | "week" | "month";

export interface RecurrenceValue {
  freq: RecurrenceFreq;
  interval: number;
  days: number[]; // 0 = Monday ... 6 = Sunday, used for weekly
}

export interface RepeatRuleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: RecurrenceValue;
  title?: string;
  onChange?: (value: RecurrenceValue) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };
const FREQS: { id: RecurrenceFreq; label: string }[] = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
];
const LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
const NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function summarize(v: RecurrenceValue) {
  const head = v.interval === 1 ? `Every ${v.freq}` : `Every ${v.interval} ${v.freq}s`;
  const detail =
    v.freq === "week" && v.days.length ? [...v.days].sort().map((d) => NAMES[d]).join(", ") : null;
  return { head, detail };
}

const RepeatRule = React.forwardRef<HTMLDivElement, RepeatRuleProps>(
  ({ className, defaultValue, title = "Repeat", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [value, setValue] = React.useState<RecurrenceValue>(defaultValue ?? { freq: "week", interval: 1, days: [0, 2] });
    const update = (next: RecurrenceValue) => {
      setValue(next);
      onChange?.(next);
    };
    const stepBtn =
      "flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";
    const tap = reduceMotion ? undefined : TAP;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>

        <div role="radiogroup" aria-label="Frequency" className="mt-3 grid grid-cols-3 gap-0.5 rounded-full border border-border bg-muted/40 p-0.5">
          {FREQS.map((f) => {
            const on = value.freq === f.id;
            return (
              <motion.button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={on}
                whileTap={tap}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => update({ ...value, freq: f.id })}
                className={clsx(
                  "min-w-0 truncate rounded-full px-1 py-1 text-[10px] sm:text-xs font-semibold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {f.label}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[11px] sm:text-xs font-medium text-muted-foreground">Every</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Decrease interval" disabled={value.interval <= 1} onClick={() => update({ ...value, interval: value.interval - 1 })} className={stepBtn}>
              <HugeiconsIcon icon={MinusSignIcon} size={13} />
            </button>
            <span className="w-5 text-center text-sm font-bold tabular-nums text-foreground">{value.interval}</span>
            <button type="button" aria-label="Increase interval" disabled={value.interval >= 30} onClick={() => update({ ...value, interval: value.interval + 1 })} className={stepBtn}>
              <HugeiconsIcon icon={Add01Icon} size={13} />
            </button>
          </div>
        </div>

        {value.freq === "week" && (
          <div className="mt-3 grid grid-cols-7 gap-1 sm:flex sm:justify-between" role="group" aria-label="Days of the week">
            {LETTERS.map((l, i) => {
              const on = value.days.includes(i);
              return (
                <motion.button
                  key={i}
                  type="button"
                  aria-pressed={on}
                  aria-label={NAMES[i]}
                  whileTap={tap}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => update({ ...value, days: on ? value.days.filter((d) => d !== i) : [...value.days, i] })}
                  className={clsx(
                    "flex aspect-square items-center justify-center rounded-full border text-[10px] sm:aspect-auto sm:h-9 sm:w-9 sm:text-xs font-bold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted"
                  )}
                >
                  {l}
                </motion.button>
              );
            })}
          </div>
        )}

        <p className="mt-3 rounded-md border border-primary/40 bg-primary/5 px-2.5 py-2 text-center text-[11px] sm:text-xs font-semibold text-foreground" aria-live="polite">
          <span className="block">{summarize(value).head}</span>
          {summarize(value).detail && (
            <span className="block font-medium text-muted-foreground">{summarize(value).detail}</span>
          )}
        </p>
      </div>
    );
  }
);
RepeatRule.displayName = "RepeatRule";

export { RepeatRule };
export default RepeatRule;
