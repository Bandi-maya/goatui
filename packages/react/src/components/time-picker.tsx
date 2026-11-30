import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface TimePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** "HH:MM AM" / "HH:MM PM", or "HH:MM" when use24Hour. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  use24Hour?: boolean;
}

function StepButton({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn("rounded p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING, disabled && "cursor-not-allowed opacity-40")}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-3" aria-hidden="true">
        {label.startsWith("Increase") ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
      </svg>
    </button>
  );
}

/** Migration of gallery TimePicker (app/components/ui/time-picker). Stepped hour/minute fields with AM/PM toggle. */
export const TimePicker = React.forwardRef<HTMLDivElement, TimePickerProps>(function TimePicker(
  { className, value, defaultValue = "12:00 AM", onValueChange, disabled = false, use24Hour = false, ...props }, ref
) {
  const [time, setTime] = useControllable<string>(value, defaultValue, onValueChange);

  const parsed = React.useMemo(() => {
    const parts = (time || "12:00 AM").split(" ");
    const tp = parts[0]?.split(":") ?? ["12", "00"];
    return { hour: parseInt(tp[0] ?? "12", 10) || 0, minute: parseInt(tp[1] ?? "00", 10) || 0, period: parts[1] ?? "AM" };
  }, [time]);
  const { hour, minute, period } = parsed;

  const commit = (h: number, m: number, p: string) => {
    if (disabled) return;
    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    setTime(use24Hour ? `${hh}:${mm}` : `${hh}:${mm} ${p}`);
  };

  const stepHour = (dir: 1 | -1) => {
    const max = use24Hour ? 23 : 12;
    const min = use24Hour ? 0 : 1;
    let next = hour + dir;
    if (next > max) next = min;
    if (next < min) next = max;
    commit(next, minute, period);
  };
  const stepMinute = (dir: 1 | -1) => {
    let next = minute + dir;
    if (next > 59) next = 0;
    if (next < 0) next = 59;
    commit(hour, next, period);
  };

  const fieldCls = cn(
    "w-9 border-none bg-transparent p-0 text-center text-sm font-semibold tabular-nums text-foreground",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
  );

  return (
    <div
      ref={ref}
      className={cn("inline-flex select-none items-center gap-1.5 rounded-xl border border-border bg-transparent p-2", disabled && "cursor-not-allowed opacity-50", className)}
      {...props}
    >
      <div className="flex flex-col items-center">
        <StepButton label="Increase hour" disabled={disabled} onClick={() => stepHour(1)} />
        <input
          type="text"
          aria-label="Hour"
          maxLength={2}
          disabled={disabled}
          value={String(hour).padStart(2, "0")}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (!v) return;
            let n = parseInt(v, 10);
            const max = use24Hour ? 23 : 12;
            if (n > max) n = max;
            commit(n, minute, period);
          }}
          className={fieldCls}
        />
        <StepButton label="Decrease hour" disabled={disabled} onClick={() => stepHour(-1)} />
      </div>
      <span className="pb-1 text-sm font-bold text-muted-foreground">:</span>
      <div className="flex flex-col items-center">
        <StepButton label="Increase minute" disabled={disabled} onClick={() => stepMinute(1)} />
        <input
          type="text"
          aria-label="Minute"
          maxLength={2}
          disabled={disabled}
          value={String(minute).padStart(2, "0")}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (!v) return;
            let n = parseInt(v, 10);
            if (n > 59) n = 59;
            commit(hour, n, period);
          }}
          className={fieldCls}
        />
        <StepButton label="Decrease minute" disabled={disabled} onClick={() => stepMinute(-1)} />
      </div>
      {!use24Hour && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => commit(hour, minute, period === "AM" ? "PM" : "AM")}
          aria-label="Toggle AM/PM"
          className={cn(
            "ml-1 flex h-8 items-center justify-center rounded-lg border border-border px-2.5 text-xs font-bold text-foreground transition-all hover:bg-muted active:scale-95",
            FOCUS_RING,
            disabled && "cursor-not-allowed"
          )}
        >
          {period}
        </button>
      )}
    </div>
  );
});
