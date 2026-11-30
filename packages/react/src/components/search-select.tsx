"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Chevron, useOutsidePress } from "../lib/use-dismiss";

export interface SearchSelectOption {
  value: string;
  label: string;
  /** Small secondary text, shown under the label (or beside it when grouped). */
  hint?: string;
  /** Group heading. Options with the same group should be adjacent. */
  group?: string;
  /** Leading visual, such as an icon or color chip. */
  leading?: React.ReactNode;
}

export interface SearchSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly SearchSelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Visible label above the trigger. */
  label?: string;
  /** Show a search box in the panel. Default true. */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
}

/** Listbox select with search, groups, keyboard navigation and Escape / outside-press close. */
const SearchSelect = React.forwardRef<HTMLDivElement, SearchSelectProps>(
  (
    { options, value, defaultValue = null, onValueChange, placeholder = "Choose", label, searchable = true, searchPlaceholder = "Search", emptyText = "No matches", className, ...props },
    ref
  ) => {
    const id = React.useId();
    const reduce = useReducedMotion();
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const current = value !== undefined ? value : inner;
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const list = React.useMemo(() => {
      const n = q.trim().toLowerCase();
      return n ? options.filter((o) => o.label.toLowerCase().includes(n)) : options;
    }, [options, q]);
    React.useEffect(() => setActive(0), [q]);
    const close = React.useCallback(() => {
      setOpen(false);
      setQ("");
    }, []);
    useOutsidePress(root, open, close);
    const sel = options.find((o) => o.value === current);
    const openAtSelected = () => {
      setOpen(true);
      setActive(Math.max(0, options.findIndex((o) => o.value === current)));
    };
    const pick = (v: string) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
      close();
    };
    const onKey = (e: React.KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!open) return openAtSelected();
        setActive((a) => (a + (e.key === "ArrowDown" ? 1 : list.length - 1)) % Math.max(list.length, 1));
      } else if (e.key === "Enter" || e.key === " ") {
        if (e.target instanceof HTMLInputElement && e.key === " ") return;
        e.preventDefault();
        if (open) {
          if (list[active]) pick(list[active].value);
        } else openAtSelected();
      }
    };
    return (
      <div ref={root} className={cn("relative w-full max-w-xs", className)} {...props}>
        {label ? (
          <span id={`${id}-l`} className="mb-1.5 block text-xs font-medium text-muted-foreground">
            {label}
          </span>
        ) : null}
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-p`}
          aria-labelledby={label ? `${id}-l` : undefined}
          onClick={() => (open ? close() : openAtSelected())}
          onKeyDown={onKey}
          className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-border bg-card px-3 text-left transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {sel?.leading}
          <span className={cn("flex-1 truncate text-sm font-medium", sel ? "text-foreground" : "text-muted-foreground")}>{sel ? sel.label : placeholder}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-muted-foreground">
            <Chevron />
          </motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              id={`${id}-p`}
              role="listbox"
              initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              {searchable && (
                <input
                  autoFocus
                  aria-label={searchPlaceholder}
                  placeholder={searchPlaceholder}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={onKey}
                  className="mb-1 h-9 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              )}
              <div className="max-h-60 overflow-y-auto">
                {list.length === 0 ? <div className="px-3 py-3 text-center text-xs text-muted-foreground">{emptyText}</div> : null}
                {list.map((o, i) => (
                  <React.Fragment key={o.value}>
                    {o.group && list[i - 1]?.group !== o.group ? (
                      <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{o.group}</div>
                    ) : null}
                    <div
                      role="option"
                      aria-selected={o.value === current}
                      data-active={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => pick(o.value)}
                      className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2", i === active && "bg-muted")}
                    >
                      {o.leading}
                      <span className="flex flex-1 flex-col leading-tight">
                        <span className="text-sm text-foreground">{o.label}</span>
                        {o.hint ? <span className="text-[11px] text-muted-foreground">{o.hint}</span> : null}
                      </span>
                      {o.value === current ? (
                        <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden>
                          <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
                        </svg>
                      ) : null}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
SearchSelect.displayName = "SearchSelect";

export { SearchSelect };
