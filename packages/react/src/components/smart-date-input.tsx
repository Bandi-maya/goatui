"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { FIELD, ListPanel, optionClass } from "../lib/listbox";

export interface DateSuggestion {
  label: string;
  date: Date;
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Understands "today", "tomorrow", "in 3 days", "fri" and "next fri". `now` is injectable for tests. */
export function parseDateQuery(q: string, now: Date = new Date()): DateSuggestion[] {
  const t = q.trim().toLowerCase();
  const base = new Date(now);
  base.setHours(12, 0, 0, 0);
  const add = (n: number) => {
    const d = new Date(base);
    d.setDate(d.getDate() + n);
    return d;
  };
  const out: DateSuggestion[] = [];
  if (!t || "today".startsWith(t)) out.push({ label: "Today", date: add(0) });
  if (!t || "tomorrow".startsWith(t)) out.push({ label: "Tomorrow", date: add(1) });
  const m = t.match(/^in (\d{1,2}) ?d?a?y?s?$/);
  if (m) out.push({ label: `In ${m[1]} days`, date: add(+m[1]) });
  const next = t.startsWith("next");
  const word = t.replace(/^next /, "");
  DAYS.forEach((name, i) => {
    const d3 = name.slice(0, 3).toLowerCase();
    if (t.length >= 2 && (d3.startsWith(word.slice(0, 3)) || word.startsWith(d3))) {
      const diff = (i - base.getDay() + 7) % 7 || 7;
      out.push({ label: `${next ? "Next " : ""}${name}`, date: add(diff + (next ? 7 : 0)) });
    }
  });
  return out.slice(0, 5);
}

export interface SmartDateInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  placeholder?: string;
  /** Format for the right-hand date in each suggestion. */
  formatDate?: (d: Date) => string;
}

const defaultFormat = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/** Type a natural-language date and pick from the matching suggestions. */
const SmartDateInput = React.forwardRef<HTMLDivElement, SmartDateInputProps>(
  ({ value, defaultValue = null, onValueChange, placeholder = "When?", formatDate = defaultFormat, className, ...props }, ref) => {
    const id = React.useId();
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [inner, setInner] = React.useState<Date | null>(defaultValue);
    const val = value !== undefined ? value : inner;
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(0);
    const res = React.useMemo(() => parseDateQuery(q), [q]);
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    const commit = (d: Date | null) => {
      if (value === undefined) setInner(d);
      onValueChange?.(d);
    };
    const pick = (i: number) => {
      const r = res[i];
      if (!r) return;
      commit(r.date);
      setQ(r.label);
      setOpen(false);
    };
    return (
      <div ref={root} className={cn("relative w-full max-w-xs", className)} {...props}>
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-p`}
          aria-autocomplete="list"
          placeholder={placeholder}
          value={q}
          className={FIELD}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
            if (val) commit(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(res.length - 1, a + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            }
            if (e.key === "Enter") {
              e.preventDefault();
              pick(active);
            }
            if (e.key === "Escape") close();
          }}
        />
        <ListPanel open={open} id={`${id}-p`}>
          {res.length === 0 ? <div className="px-3 py-3 text-center text-xs text-muted-foreground">No date understood</div> : null}
          {res.map((r, i) => (
            <div key={r.label} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => pick(i)} className={cn(optionClass(i === active), "justify-between")}>
              <span className="text-sm text-foreground">{r.label}</span>
              <span className="text-xs tabular-nums text-muted-foreground">{formatDate(r.date)}</span>
            </div>
          ))}
        </ListPanel>
        {val && !open ? (
          <p className="mt-3 text-center text-sm text-foreground" aria-live="polite">
            {formatDate(val)}
          </p>
        ) : null}
      </div>
    );
  }
);
SmartDateInput.displayName = "SmartDateInput";

export { SmartDateInput };
