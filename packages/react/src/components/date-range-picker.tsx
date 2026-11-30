import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";
import { useOutsidePress } from "../lib/use-dismiss";
import { CalendarIcon, EASE_OUT, MonthGrid, formatDate, startOfDay } from "../lib/date-shared";

export interface DateRange {
  from: Date | null;
  to: Date | null;
}
export interface DateRangePreset {
  label: string;
  range: () => DateRange;
}

export interface DateRangePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange) => void;
  placeholder?: string;
  presets?: DateRangePreset[];
  disabled?: boolean;
}

/** Migration of gallery DateRangePicker (app/components/ui/date-range-picker). */
export const DateRangePicker = React.forwardRef<HTMLDivElement, DateRangePickerProps>(function DateRangePicker(
  { className, value, defaultValue = { from: null, to: null }, onChange, placeholder = "Pick a range", presets, disabled = false, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useControllable<DateRange>(value, defaultValue, onChange);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  useOutsidePress(rootRef, open, () => setOpen(false));
  const [month, setMonth] = React.useState<Date>(() => startOfDay(range.from ?? new Date()));

  const pick = (d: Date) => {
    const day = startOfDay(d);
    if (!range.from || (range.from && range.to)) {
      setRange({ from: day, to: null });
    } else if (day >= startOfDay(range.from)) {
      setRange({ from: range.from, to: day });
      setOpen(false);
      triggerRef.current?.focus();
    } else {
      setRange({ from: day, to: startOfDay(range.from) });
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const label = range.from
    ? range.to
      ? `${formatDate(range.from)} – ${formatDate(range.to)}`
      : formatDate(range.from)
    : placeholder;

  const inRange = (d: Date) => {
    if (!range.from || !range.to) return false;
    const t = startOfDay(d).getTime();
    return t > startOfDay(range.from).getTime() && t < startOfDay(range.to!).getTime();
  };
  const isSel = (d: Date) => {
    const t = startOfDay(d).getTime();
    return (range.from != null && t === startOfDay(range.from).getTime()) || (range.to != null && t === startOfDay(range.to).getTime());
  };

  return (
    <div ref={ref} className={cn("relative inline-block w-full max-w-xs", className)} {...props}>
      <div ref={rootRef} className="contents">
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setMonth(startOfDay(range.from ?? new Date()));
          setOpen(!open);
        }}
        className={cn(
          "flex h-10 w-full items-center gap-2 rounded-md border border-border bg-background px-3 text-left text-sm text-foreground transition-colors hover:bg-muted/60",
          FOCUS_RING,
          !range.from && "text-muted-foreground",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <CalendarIcon className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate font-serif tabular-nums">{label}</span>
        <ChevronDownIcon className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-150", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose a date range"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            className="absolute z-50 mt-1 flex rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
          >
            {presets && presets.length > 0 && (
              <div className="flex flex-col gap-0.5 border-r border-border p-2">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => { setRange(p.range()); setOpen(false); triggerRef.current?.focus(); }}
                    className={cn("whitespace-nowrap rounded-md px-2 py-1 text-left text-xs text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            <MonthGrid month={month} onMonthChange={setMonth} isSelected={isSel} isInRange={inRange} onPick={pick} />
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
});
