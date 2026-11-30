"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import {
  useSelectListbox,
  useControllable,
  type SelectOption,
  SearchIcon,
  ChevronDownIcon,
} from "../lib/select-shared";

export interface GroupedSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

const DEMO_OPTIONS: SelectOption[] = [
  { value: "ist", label: "India Standard Time", hint: "UTC+5:30", group: "Asia" },
  { value: "sgt", label: "Singapore Time", hint: "UTC+8", group: "Asia" },
  { value: "jst", label: "Japan Standard Time", hint: "UTC+9", group: "Asia" },
  { value: "cet", label: "Central European Time", hint: "UTC+1", group: "Europe" },
  { value: "gmt", label: "Greenwich Mean Time", hint: "UTC+0", group: "Europe" },
  { value: "pst", label: "Pacific Time", hint: "UTC-8", group: "Americas" },
  { value: "est", label: "Eastern Time", hint: "UTC-5", group: "Americas" },
];

/** Listbox whose options render under group headings, with search. Migration of gallery SelectFamily GroupedSelect. */
const GroupedSelect = React.forwardRef<HTMLDivElement, GroupedSelectProps>(
  (
    {
      options = DEMO_OPTIONS,
      value,
      defaultValue = "ist",
      onValueChange,
      label = "Time zone",
      placeholder = "Choose an option",
      className,
      ...props
    },
    ref
  ) => {
    const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
    const s = useSelectListbox(options, current, setCurrent);
    const reduce = useReducedMotion();
    const cur = options.find((o) => o.value === current);
    const labelId = React.useId();
    return (
      <div ref={ref} className={cn("relative flex w-full max-w-[340px] flex-col gap-1.5", className)} {...props}>
        <div ref={s.root} className="contents">
          <span id={labelId} className="text-xs font-semibold text-muted-foreground">
            {label}
          </span>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={s.open}
            aria-labelledby={labelId}
            onClick={() => s.setOpen(!s.open)}
            onKeyDown={s.onKey}
            className={cn(
              "flex h-11 w-full items-center gap-2.5 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground transition-[border-color,box-shadow] duration-150 ease-out",
              s.open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]",
              FOCUS_RING
            )}
          >
            <span className="min-w-0 flex-1 break-words text-left">{cur ? cur.label : placeholder}</span>
            {cur?.hint ? <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{cur.hint}</span> : null}
            <motion.span
              animate={{ rotate: s.open ? 180 : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }}
              className="grid shrink-0 place-items-center text-muted-foreground"
            >
              <ChevronDownIcon />
            </motion.span>
          </button>
          <AnimatePresence>
            {s.open ? (
              <motion.div
                role="listbox"
                aria-labelledby={labelId}
                initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{ transformOrigin: "top center" }}
                className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-[14px] border border-border bg-card p-1 shadow-lg"
              >
                <div className="mb-1 flex h-10 items-center gap-2 border-b border-border px-2.5 text-muted-foreground">
                  <SearchIcon />
                  <input
                    autoFocus
                    aria-label={`Search ${label}`}
                    placeholder={`Search ${label.toLowerCase()}`}
                    value={s.q}
                    onChange={(e) => s.setQ(e.target.value)}
                    onKeyDown={s.onKey}
                    className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="max-h-[232px] overflow-y-auto overscroll-contain">
                  {s.list.length === 0 ? (
                    <div className="px-2.5 py-3.5 text-center text-[13px] text-muted-foreground">Nothing matches &quot;{s.q}&quot;</div>
                  ) : null}
                  {s.list.map((o, i) => (
                    <React.Fragment key={o.value}>
                      {i === 0 || s.list[i - 1].group !== o.group ? (
                        <div className="px-2.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">{o.group}</div>
                      ) : null}
                      <div
                        role="option"
                        aria-selected={o.value === current}
                        data-active={i === s.active}
                        onMouseEnter={() => s.setActive(i)}
                        onClick={() => s.choose(o.value)}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-sm",
                          i === s.active && "bg-muted"
                        )}
                      >
                        <span className={cn("min-w-0 flex-1 break-words font-medium", o.value === current && "font-semibold")}>{o.label}</span>
                        {o.hint ? <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{o.hint}</span> : null}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
GroupedSelect.displayName = "GroupedSelect";

export { GroupedSelect };
