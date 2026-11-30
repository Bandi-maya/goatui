"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { DiCheck, DiChevronDown, DiX } from "./data-inputs-shared";

export interface ComboGroup {
  label: string;
  options: string[];
}

export interface GroupedComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  groups?: ComboGroup[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  label?: string;
}

const DEFAULT_GROUPS: ComboGroup[] = [
  { label: "South", options: ["Bengaluru", "Chennai", "Hyderabad", "Kochi"] },
  { label: "West", options: ["Mumbai", "Pune", "Ahmedabad"] },
  { label: "North", options: ["Delhi", "Jaipur", "Lucknow"] },
];

const GroupedCombobox = React.forwardRef<HTMLDivElement, GroupedComboboxProps>(
  ({ className, groups = DEFAULT_GROUPS, value, defaultValue = null, onChange, placeholder = "Pick a city...", label = "City", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [highlight, setHighlight] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const listId = React.useId();
    const current = value !== undefined ? value : inner;

    const flat = React.useMemo(
      () =>
        groups.flatMap((g) =>
          g.options
            .filter((o) => o.toLowerCase().includes(query.toLowerCase()))
            .map((o) => ({ group: g.label, option: o }))
        ),
      [groups, query]
    );

    React.useEffect(() => {
      if (!open) return;
      const onDoc = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      return () => document.removeEventListener("mousedown", onDoc);
    }, [open]);

    const select = (v: string | null) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
      setOpen(false);
      setQuery("");
    };

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <span className="text-sm font-bold tracking-tight text-foreground">{label}</span>
        <div className="relative mt-2">
          <input
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && flat[highlight] ? `${listId}-${highlight}` : undefined}
            value={open ? query : current ?? ""}
            onFocus={() => { setOpen(true); setQuery(""); setHighlight(0); }}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHighlight((h) => Math.min(h + 1, flat.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
              else if (e.key === "Enter" && open && flat[highlight]) { e.preventDefault(); select(flat[highlight].option); }
              else if (e.key === "Escape") setOpen(false);
            }}
            placeholder={placeholder}
            className="h-10 w-full rounded-md border border-border bg-background px-3 pr-16 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          {current && !open && (
            <button
              type="button"
              aria-label="Clear selection"
              onClick={() => select(null)}
              className="absolute right-9 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <DiX size={11} />
            </button>
          )}
          <DiChevronDown size={13} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul
              id={listId}
              role="listbox"
              aria-label={label}
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
              className="absolute inset-x-3 z-20 mt-1.5 max-h-56 overflow-y-auto rounded-md border border-border bg-popover p-1 shadow-lg sm:inset-x-4"
            >
              {flat.length === 0 && <li className="px-3 py-2 text-xs text-muted-foreground">No matches</li>}
              {groups.map((g) => {
                const opts = g.options.filter((o) => o.toLowerCase().includes(query.toLowerCase()));
                if (opts.length === 0) return null;
                return (
                  <li key={g.label}>
                    <div className="px-3 pb-0.5 pt-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{g.label}</div>
                    <ul role="group" aria-label={g.label}>
                      {opts.map((o) => {
                        const idx = flat.findIndex((f) => f.option === o);
                        return (
                          <li
                            key={o}
                            id={`${listId}-${idx}`}
                            role="option"
                            aria-selected={current === o}
                            onClick={() => select(o)}
                            onMouseEnter={() => setHighlight(idx)}
                            className={cn(
                              "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm",
                              highlight === idx ? "bg-muted" : "",
                              current === o ? "font-semibold text-primary" : "text-foreground"
                            )}
                          >
                            {o}
                            {current === o && <DiCheck size={12} className="ml-auto" />}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
GroupedCombobox.displayName = "GroupedCombobox";

export { GroupedCombobox };
