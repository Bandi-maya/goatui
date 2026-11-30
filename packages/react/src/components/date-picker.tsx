import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";
import { useOutsidePress } from "../lib/use-dismiss";
import { CalendarIcon, EASE_OUT, MonthGrid, formatDate, startOfDay } from "../lib/date-shared";

export interface DatePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
}

/** Migration of gallery DatePicker (app/components/ui/date-picker). Popover month grid, self-contained. */
export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  { className, value, defaultValue = null, onChange, placeholder = "Pick a date", disabled = false, minDate, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [date, setDate] = useControllable<Date | null>(value, defaultValue, onChange);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  useOutsidePress(rootRef, open, () => setOpen(false));
  const [month, setMonth] = React.useState<Date>(() => startOfDay(date ?? new Date()));

  const pick = (d: Date) => {
    setDate(d);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const min = minDate ? startOfDay(minDate) : null;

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
          setMonth(startOfDay(date ?? new Date()));
          setOpen(!open);
        }}
        className={cn(
          "flex h-10 w-full items-center gap-2 rounded-md border border-border bg-background px-3 text-left text-sm text-foreground transition-colors hover:bg-muted/60",
          FOCUS_RING,
          !date && "text-muted-foreground",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <CalendarIcon className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate font-serif tabular-nums">{date ? formatDate(date) : placeholder}</span>
        <ChevronDownIcon className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-150", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose a date"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            className="absolute z-50 mt-1 rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
          >
            <MonthGrid
              month={month}
              onMonthChange={setMonth}
              isSelected={(d) => !!date && startOfDay(d).getTime() === startOfDay(date).getTime()}
              isDisabled={min ? (d) => startOfDay(d) < min : undefined}
              onPick={pick}
            />
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
});
