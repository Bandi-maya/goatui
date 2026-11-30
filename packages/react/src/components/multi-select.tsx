"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, ChevronDownIcon, XSmallIcon, TickIcon } from "../lib/select-shared";

export interface MultiSelectOption {
  label: string;
  value: string;
}

export interface MultiSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: MultiSelectOption[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  defaultValue?: string[];
  placeholder?: string;
  disabled?: boolean;
  maxSelected?: number | null;
}

const DEMO_OPTIONS: MultiSelectOption[] = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
  { label: "Solid", value: "solid" },
  { label: "Angular", value: "angular" },
];

/** Chip-style multi-select with typeahead, Backspace removal and clear-all. Migration of gallery prim MultiSelect. */
const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  (
    {
      options = DEMO_OPTIONS,
      value,
      onValueChange,
      defaultValue = [],
      placeholder = "Select options...",
      disabled = false,
      maxSelected = null,
      className,
      ...props
    },
    ref
  ) => {
    const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState("");
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const reduce = useReducedMotion();

    const update = (next: string[]) => {
      if (!disabled) setSelected(next);
    };
    const selectOption = (v: string) => {
      if (selected.includes(v)) {
        update(selected.filter((x) => x !== v));
      } else {
        if (maxSelected && selected.length >= maxSelected) return;
        update([...selected, v]);
      }
      setSearch("");
      inputRef.current?.focus();
    };
    const removeOption = (v: string, e: React.MouseEvent) => {
      e.stopPropagation();
      update(selected.filter((x) => x !== v));
    };

    React.useEffect(() => {
      const onDown = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener("mousedown", onDown);
      return () => document.removeEventListener("mousedown", onDown);
    }, []);

    const filtered = options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()));

    return (
      <div
        ref={ref}
        className={cn("relative w-full", className)}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "Backspace" && search === "" && selected.length > 0) update(selected.slice(0, -1));
          if (e.key === "Escape") {
            setOpen(false);
            inputRef.current?.blur();
          }
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        {...props}
      >
        <div ref={containerRef} className="contents">
          <div
            onClick={() => !disabled && setOpen(!open)}
            className={cn(
              "flex min-h-11 w-full cursor-pointer flex-wrap items-center justify-between rounded-xl border border-border bg-card px-3 py-1 text-sm transition-[border-color,box-shadow] focus-within:ring-4 focus-within:ring-ring/20",
              disabled && "cursor-not-allowed opacity-50",
              open && "border-primary"
            )}
          >
            <div className="flex flex-1 flex-wrap items-center gap-1.5">
              {selected.map((v) => {
                const opt = options.find((o) => o.value === v);
                return (
                  <span
                    key={v}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary"
                  >
                    {opt ? opt.label : v}
                    <button
                      type="button"
                      disabled={disabled}
                      aria-label={`Remove ${opt ? opt.label : v}`}
                      onClick={(e) => removeOption(v, e)}
                      className="rounded-full p-0.5 transition-colors hover:bg-primary/20 focus:outline-none"
                    >
                      <XSmallIcon size={12} />
                    </button>
                  </span>
                );
              })}
              <input
                ref={inputRef}
                type="text"
                disabled={disabled}
                aria-label={placeholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setOpen(true);
                }}
                placeholder={selected.length === 0 ? placeholder : ""}
                className="min-w-[60px] flex-1 border-none bg-transparent py-1 text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground focus:ring-0"
              />
            </div>
            <div className="ml-2 flex shrink-0 items-center gap-1.5">
              {selected.length > 0 && !disabled ? (
                <button
                  type="button"
                  aria-label="Clear all"
                  onClick={(e) => {
                    e.stopPropagation();
                    update([]);
                    setSearch("");
                    setOpen(false);
                  }}
                  className={cn("rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
                >
                  <XSmallIcon size={14} />
                </button>
              ) : null}
              <span className={cn("text-muted-foreground transition-transform duration-200", open && "rotate-180")}>
                <ChevronDownIcon size={16} />
              </span>
            </div>
          </div>

          <AnimatePresence>
            {open && !disabled ? (
              <motion.div
                role="listbox"
                aria-multiselectable="true"
                initial={reduce ? false : { opacity: 0, y: 4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
              >
                {filtered.length === 0 ? (
                  <div className="px-3 py-4 text-center text-xs font-semibold text-muted-foreground">No options found</div>
                ) : (
                  filtered.map((option) => {
                    const isSelected = selected.includes(option.value);
                    return (
                      <div
                        key={option.value}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => selectOption(option.value)}
                        className={cn(
                          "flex cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors",
                          isSelected ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                        )}
                      >
                        <span className="break-words">{option.label}</span>
                        {isSelected ? (
                          <span className="text-primary">
                            <TickIcon size={14} />
                          </span>
                        ) : null}
                      </div>
                    );
                  })
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
