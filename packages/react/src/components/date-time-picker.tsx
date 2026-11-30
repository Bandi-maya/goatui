import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { MonthGrid, TAP, formatDate, startOfDay } from "../lib/date-shared";

export interface DateTimePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  title?: string;
}

/** Migration of gallery DateTimePicker (app/components/ui/date-time-picker). Card with month grid and time fields. */
export const DateTimePicker = React.forwardRef<HTMLDivElement, DateTimePickerProps>(function DateTimePicker(
  { className, value, defaultValue = null, onChange, title = "Schedule", ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [date, setDate] = useControllable<Date | null>(value, defaultValue, onChange ? (d) => { if (d) onChange(d); } : undefined);
  const [month, setMonth] = React.useState<Date>(() => startOfDay(date ?? new Date()));

  const hour12 = date ? ((date.getHours() + 11) % 12) + 1 : 9;
  const minute = date ? date.getMinutes() : 30;
  const pm = date ? date.getHours() >= 12 : true;

  const withTime = (h12: number, m: number, isPm: boolean) => {
    const base = date ? new Date(date) : startOfDay(new Date());
    base.setHours((h12 % 12) + (isPm ? 12 : 0), m, 0, 0);
    setDate(base);
  };

  const fieldCls = cn("w-12 rounded-md border border-border bg-background px-1 py-1 text-center text-sm font-semibold tabular-nums text-foreground", FOCUS_RING);

  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <h3 className="mb-2 border-b-2 border-foreground pb-2 font-serif text-lg leading-none tracking-tight text-foreground">{title}</h3>
      <MonthGrid
        month={month}
        onMonthChange={setMonth}
        isSelected={(d) => !!date && startOfDay(d).getTime() === startOfDay(date).getTime()}
        onPick={(d) => { const n = new Date(d); n.setHours(date ? date.getHours() : 21, date ? date.getMinutes() : 30, 0, 0); setDate(n); }}
        className="w-full"
      />
      <div className="mt-2 flex items-center justify-center gap-1.5 border-t border-border pt-2">
        <input aria-label="Hour" type="text" maxLength={2} className={fieldCls} value={String(hour12).padStart(2, "0")}
          onFocus={(e) => e.target.select()}
          onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (!v) return; let n = parseInt(v, 10); if (n > 12) n = 12; if (n < 1) n = 1; withTime(n, minute, pm); }} />
        <span className="text-sm font-bold text-muted-foreground">:</span>
        <input aria-label="Minute" type="text" maxLength={2} className={fieldCls} value={String(minute).padStart(2, "0")}
          onFocus={(e) => e.target.select()}
          onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (!v) return; let n = parseInt(v, 10); if (n > 59) n = 59; withTime(hour12, n, pm); }} />
        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : TAP}
          onClick={() => withTime(hour12, minute, !pm)}
          className={cn("ml-1 rounded-md border border-border px-2 py-1 text-xs font-bold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
        >
          {pm ? "PM" : "AM"}
        </motion.button>
      </div>
      <p className="mt-2 text-center font-serif text-sm italic text-muted-foreground">
        {date ? `${formatDate(date)} · ${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${pm ? "PM" : "AM"}` : "Nothing scheduled"}
      </p>
    </div>
  );
});
