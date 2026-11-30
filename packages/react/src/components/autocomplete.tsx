"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, XSmallIcon, TickIcon } from "../lib/select-shared";

export interface AutocompleteOption {
  label: string;
  value?: string;
}

export interface AutocompleteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "value"> {
  options?: AutocompleteOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  label?: React.ReactNode;
  id?: string;
}

const DEMO_OPTIONS: AutocompleteOption[] = [
  { label: "Apple" },
  { label: "Apricot" },
  { label: "Avocado" },
  { label: "Banana" },
  { label: "Blueberry" },
  { label: "Cherry" },
  { label: "Grape" },
  { label: "Mango" },
];

/** Text input with a filterable suggestion list and a clear button. Migration of gallery prim Autocomplete. */
const Autocomplete = React.forwardRef<HTMLDivElement, AutocompleteProps>(
  (
    {
      options = DEMO_OPTIONS,
      value,
      onValueChange,
      defaultValue = "",
      placeholder = "Search items...",
      disabled = false,
      label,
      id,
      className,
      ...props
    },
    ref
  ) => {
    const [inputValue, setInputValue] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [active, setActive] = React.useState(0);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const reduce = useReducedMotion();

    const filtered = React.useMemo(() => {
      if (!inputValue) return options;
      return options.filter((o) => o.label.toLowerCase().includes(inputValue.toLowerCase()));
    }, [options, inputValue]);

    React.useEffect(() => {
      const onDown = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener("mousedown", onDown);
      return () => document.removeEventListener("mousedown", onDown);
    }, []);

    const selectOption = (option: AutocompleteOption) => {
      setInputValue(option.label);
      setOpen(false);
      setActive(0);
    };

    return (
      <div ref={ref} className={cn("relative w-full max-w-[340px]", className)} {...props}>
        <div
          ref={containerRef}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) {
                setOpen(true);
                return;
              }
              setActive((p) => (p + 1 >= filtered.length ? 0 : p + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              if (!open) return;
              setActive((p) => (p - 1 < 0 ? filtered.length - 1 : p - 1));
            } else if (e.key === "Enter") {
              if (open && filtered[active]) {
                e.preventDefault();
                selectOption(filtered[active]);
              }
            } else if (e.key === "Escape") {
              setOpen(false);
              inputRef.current?.blur();
            }
          }}
        >
          {label ? (
            <label htmlFor={inputId} className="mb-1.5 block text-xs font-semibold text-muted-foreground">
              {label}
            </label>
          ) : null}
          <div className="relative">
            <input
              ref={inputRef}
              id={inputId}
              role="combobox"
              aria-expanded={open}
              aria-autocomplete="list"
              aria-controls={`${inputId}-list`}
              disabled={disabled}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setOpen(true);
                setActive(0);
              }}
              onFocus={() => setOpen(true)}
              placeholder={placeholder}
              className={cn(
                "min-h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50",
                FOCUS_RING
              )}
            />
            {inputValue && !disabled ? (
              <button
                type="button"
                aria-label="Clear"
                onClick={(e) => {
                  e.stopPropagation();
                  setInputValue("");
                  setOpen(true);
                  inputRef.current?.focus();
                }}
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  FOCUS_RING
                )}
              >
                <XSmallIcon size={12} />
              </button>
            ) : null}
          </div>
          <AnimatePresence>
            {open && !disabled && filtered.length > 0 ? (
              <motion.ul
                id={`${inputId}-list`}
                role="listbox"
                aria-label={typeof label === "string" ? label : placeholder}
                initial={reduce ? false : { opacity: 0, y: 4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
              >
                {filtered.map((option, i) => {
                  const isSelected = inputValue === option.label;
                  return (
                    <li
                      key={option.label}
                      role="option"
                      aria-selected={isSelected}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectOption(option);
                      }}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "flex cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors",
                        i === active && "bg-muted",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      <span className="break-words">{option.label}</span>
                      {isSelected ? <TickIcon size={14} /> : null}
                    </li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
Autocomplete.displayName = "Autocomplete";

export { Autocomplete };
