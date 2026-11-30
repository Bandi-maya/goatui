"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ChipInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Chips failing this stay outlined. Default: accepts everything. */
  validate?: (chip: string) => boolean;
  label?: string;
  placeholder?: string;
}

/** Type a value, then comma, Enter or blur turns it into a chip. Backspace removes the last chip. */
const ChipInput = React.forwardRef<HTMLDivElement, ChipInputProps>(
  ({ value, defaultValue = [], onValueChange, validate = () => true, label, placeholder, className, ...props }, ref) => {
    const id = React.useId();
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const chips = value ?? inner;
    const [q, setQ] = React.useState("");
    const commitChips = (next: string[]) => {
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const add = (raw: string) => {
      const v = raw.trim().replace(/,$/, "");
      if (v && !chips.includes(v)) commitChips([...chips, v]);
      setQ("");
    };
    const invalid = chips.filter((c) => !validate(c)).length;
    return (
      <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
        {label ? (
          <label htmlFor={id} className="mb-1 block text-xs text-muted-foreground">
            {label}
          </label>
        ) : null}
        <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card p-1.5 focus-within:ring-2 focus-within:ring-ring">
          {chips.map((c) => (
            <motion.span
              layout
              key={c}
              initial={reduce ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              data-valid={validate(c)}
              className={cn("flex items-center gap-1 rounded-full py-1 pl-3 pr-1 text-xs", validate(c) ? "bg-muted text-foreground" : "border border-destructive text-destructive")}
            >
              {c}
              <button type="button" aria-label={`Remove ${c}`} onClick={() => commitChips(chips.filter((x) => x !== c))} className="grid size-6 place-items-center rounded-full hover:bg-border">
                <svg width="10" height="10" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </motion.span>
          ))}
          <input
            id={id}
            value={q}
            placeholder={chips.length ? "" : placeholder}
            onChange={(e) => (e.target.value.endsWith(",") ? add(e.target.value) : setQ(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add(q);
              }
              if (e.key === "Backspace" && !q) commitChips(chips.slice(0, -1));
            }}
            onBlur={() => add(q)}
            className="min-h-8 min-w-24 flex-1 bg-transparent px-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">
          {chips.length - invalid} valid{invalid ? `, ${invalid} to fix` : ""}
        </p>
      </div>
    );
  }
);
ChipInput.displayName = "ChipInput";

export { ChipInput };
