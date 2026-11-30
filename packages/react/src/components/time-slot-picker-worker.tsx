"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, useSelectListbox, ChevronDownIcon, SearchIcon, TickIcon, type SelectOption } from "../lib/select-shared";
import { ClockIcon, EASE_OUT } from "../lib/date-shared";

export interface TimeSlotPickerPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  slots?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  heading?: string;
  subheading?: string;
}

const DEFAULT_SLOTS = (() => {
  const out: string[] = [];
  for (let h = 0; h < 24; h++) {
    for (const m of [0, 30]) {
      const h12 = ((h + 11) % 12) + 1;
      out.push(`${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`);
    }
  }
  return out;
})();

/** Migration of gallery InputFamily.TimePicker (renamed to avoid the prim TimePicker). Searchable listbox of preset times. */
export const TimeSlotPickerWorker = React.forwardRef<HTMLDivElement, TimeSlotPickerPropsWorker>(function TimeSlotPickerWorker(
  { className, slots = DEFAULT_SLOTS, value, defaultValue = "9:30 AM", onChange, placeholder = "Pick a time", heading, subheading, ...props }, ref
) {
  const options = React.useMemo<SelectOption[]>(() => slots.map((s) => ({ value: s, label: s })), [slots]);
  const [val, setVal] = useControllable<string>(value, defaultValue, onChange);
  const s = useSelectListbox(options, val, setVal);
  const reduce = useReducedMotion();
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (s.open) { const el = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]'); el?.scrollIntoView?.({ block: "center" }); }
  }, [s.open]);

  return (
    <div ref={ref} className={cn("grid w-full max-w-sm gap-3", className)} {...props}>
      {(heading || subheading) && (
        <div>
          {heading && <h2 className="font-serif text-base font-semibold text-foreground">{heading}</h2>}
          {subheading && <p className="text-xs text-muted-foreground">{subheading}</p>}
        </div>
      )}
      <div ref={s.root} className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={s.open}
          onClick={() => s.setOpen(!s.open)}
          onKeyDown={s.onKey}
          className={cn(
            "flex h-10 w-full items-center gap-2 rounded-md border border-border bg-background px-3 text-left text-sm text-foreground transition-colors hover:bg-muted/60",
            FOCUS_RING,
            s.open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]"
          )}
        >
          <ClockIcon className="shrink-0 text-muted-foreground" />
          <span className={cn("min-w-0 flex-1 truncate tabular-nums", val ? "font-semibold" : "text-muted-foreground")}>{val || placeholder}</span>
          <motion.span animate={{ rotate: s.open ? 180 : 0 }} transition={{ duration: 0.15, ease: EASE_OUT }} className="shrink-0 text-muted-foreground">
            <ChevronDownIcon size={14} />
          </motion.span>
        </button>
        <AnimatePresence>
          {s.open && (
            <motion.div
              role="listbox"
              aria-label={heading ?? "Time"}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 4 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="absolute z-50 mt-1 max-h-56 w-full overflow-auto rounded-md border border-border bg-card p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
            >
              <div className="sticky top-0 mb-1 flex items-center gap-1.5 rounded-md bg-card px-2 py-1">
                <SearchIcon size={14} className="text-muted-foreground" />
                <input
                  autoFocus
                  value={s.q}
                  placeholder="Search times, e.g. 10"
                  aria-label="Search times"
                  onChange={(e) => s.setQ(e.target.value)}
                  onKeyDown={s.onKey}
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              <div ref={listRef}>
                {s.list.length === 0 && <div className="px-2 py-3 text-center text-xs text-muted-foreground">No time matches.</div>}
                {s.list.map((o, i) => (
                  <button
                    key={o.value}
                    type="button"
                    role="option"
                    aria-selected={o.value === val}
                    data-active={i === s.active}
                    onMouseEnter={() => s.setActive(i)}
                    onClick={() => s.choose(o.value)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm tabular-nums text-foreground transition-colors",
                      FOCUS_RING,
                      i === s.active && "bg-muted"
                    )}
                  >
                    {o.label}
                    {o.value === val && <TickIcon size={14} className="text-primary" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});
