import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { ArrowLeftIcon, ArrowRightIcon, MONTHS_SHORT, TAP } from "../lib/date-shared";

export interface MonthValue {
  year: number;
  month: number; // 0..11
}

export interface MonthPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: MonthValue | null;
  defaultValue?: MonthValue | null;
  title?: string;
  onChange?: (value: MonthValue | null) => void;
}

/** Migration of gallery MonthPicker (app/components/ui/month-picker). */
export const MonthPicker = React.forwardRef<HTMLDivElement, MonthPickerProps>(function MonthPicker(
  { className, value, defaultValue = null, title = "Month", onChange, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const now = new Date();
  const [year, setYear] = React.useState(now.getFullYear());
  const [sel, setSel] = useControllable<MonthValue | null>(value, defaultValue, onChange);

  const navBtn = cn("flex h-7 w-7 items-center justify-center text-foreground transition-colors hover:bg-muted", FOCUS_RING);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground pb-2">
        <h3 className="font-serif text-lg leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
        <div className="flex shrink-0 items-stretch overflow-hidden rounded-md border border-border">
          <button type="button" aria-label="Previous year" onClick={() => setYear((y) => y - 1)} className={navBtn}><ArrowLeftIcon /></button>
          <span className="flex min-w-10 items-center justify-center border-x border-border font-serif text-sm tabular-nums text-foreground">{year}</span>
          <button type="button" aria-label="Next year" onClick={() => setYear((y) => y + 1)} className={navBtn}><ArrowRightIcon /></button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 sm:grid-cols-4">
        {MONTHS_SHORT.map((label, m) => {
          const isSel = !!sel && sel.year === year && sel.month === m;
          const isCurrent = year === now.getFullYear() && m === now.getMonth();
          return (
            <motion.button
              key={label}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              aria-pressed={isSel}
              onClick={() => setSel(isSel ? null : { year, month: m })}
              className={cn(
                "rounded-md border px-2 py-2 text-xs font-semibold transition-colors duration-150",
                FOCUS_RING,
                isSel ? "border-primary bg-primary text-primary-foreground" : isCurrent ? "border-primary text-foreground hover:bg-muted" : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {label}
            </motion.button>
          );
        })}
      </div>
      <p className="mt-3 border-t border-border pt-2 text-center font-serif text-sm italic text-muted-foreground">
        {sel ? `${MONTHS_SHORT[sel.month]} ${sel.year}` : "No month selected"}
      </p>
    </div>
  );
});
