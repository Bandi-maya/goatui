import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";
import { useOutsidePress } from "../lib/use-dismiss";
import { CalendarIcon, EASE_OUT, MonthGrid, formatDate, startOfDay } from "../lib/date-shared";

export interface DeliveryDatePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  heading?: string;
  subheading?: string;
  /** Quick-pick chips, e.g. [{label:"Tomorrow", days:1}]. */
  quickPicks?: { label: string; days: number }[];
}

const DEFAULT_QUICK = [
  { label: "Tomorrow", days: 1 },
  { label: "In 2 days", days: 2 },
  { label: "Next week", days: 7 },
];

/** Migration of gallery InputFamily.DeliveryDatePicker. Date popover with quick-pick chips; dates before today disabled. */
export const DeliveryDatePicker = React.forwardRef<HTMLDivElement, DeliveryDatePickerProps>(function DeliveryDatePicker(
  { className, value, defaultValue, onChange, heading = "Reschedule delivery", subheading, quickPicks = DEFAULT_QUICK, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const today = React.useMemo(() => startOfDay(new Date()), []);
  const fallback = React.useMemo(() => { const d = new Date(today); d.setDate(d.getDate() + 2); return d; }, [today]);
  const [selected, setSelected] = useControllable<Date | null>(value, defaultValue !== undefined ? defaultValue : fallback, onChange ? (d) => { if (d) onChange(d); } : undefined);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  useOutsidePress(rootRef, open, () => setOpen(false));
  const [month, setMonth] = React.useState<Date>(() => startOfDay(selected ?? today));

  const choose = (d: Date) => {
    setSelected(d);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={ref} className={cn("grid w-full max-w-sm gap-3", className)} {...props}>
      <div>
        <h2 className="font-serif text-base font-semibold text-foreground">{heading}</h2>
        {subheading && <p className="text-xs text-muted-foreground">{subheading}</p>}
      </div>
      <div className="relative" ref={rootRef}>
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => { setMonth(startOfDay(selected ?? today)); setOpen(!open); }}
          className={cn("flex h-10 w-full items-center gap-2 rounded-md border border-border bg-background px-3 text-left text-sm text-foreground transition-colors hover:bg-muted/60", FOCUS_RING)}
        >
          <CalendarIcon className="shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate font-serif tabular-nums">
            {selected ? formatDate(selected) : <span className="text-muted-foreground">Pick a delivery day</span>}
          </span>
          <ChevronDownIcon className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-150", open && "rotate-180")} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
                role="dialog"
              aria-label="Choose a delivery date"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="absolute z-50 mt-1 rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
            >
              <MonthGrid
                month={month}
                onMonthChange={setMonth}
                isSelected={(d) => !!selected && startOfDay(d).getTime() === startOfDay(selected).getTime()}
                isDisabled={(d) => startOfDay(d) < today}
                onPick={choose}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {quickPicks.map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={() => { const d = new Date(today); d.setDate(d.getDate() + q.days); choose(d); }}
            className={cn("rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
});
