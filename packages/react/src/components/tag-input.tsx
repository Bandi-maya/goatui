"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { DiX } from "./data-inputs-shared";

export interface TagInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  label?: string;
  max?: number;
}

const DEFAULT_SUGGESTIONS = ["Design", "Engineering", "Motion", "Docs", "Marketing", "Support", "Research", "Sales"];

const TagInput = React.forwardRef<HTMLDivElement, TagInputProps>(
  ({ className, value, defaultValue = ["Design"], onChange, suggestions = DEFAULT_SUGGESTIONS, placeholder = "Add a tag...", label = "Tags", max = 8, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const [text, setText] = React.useState("");
    const [focused, setFocused] = React.useState(false);
    const id = React.useId();
    const tags = value ?? inner;

    const set = (next: string[]) => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };
    const add = (tag: string) => {
      const t = tag.trim();
      if (!t || tags.includes(t) || tags.length >= max) return;
      set([...tags, t]);
      setText("");
    };
    const remove = (tag: string) => set(tags.filter((t) => t !== tag));

    const matches = text.trim()
      ? suggestions.filter((s) => s.toLowerCase().includes(text.trim().toLowerCase()) && !tags.includes(s)).slice(0, 5)
      : [];

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <label htmlFor={id} className="text-sm font-bold tracking-tight text-foreground">
          {label}
        </label>
        <div
          className={cn(
            "mt-2 flex min-h-11 flex-wrap items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1.5",
            focused && "ring-2 ring-ring"
          )}
          onClick={() => document.getElementById(id)?.focus()}
        >
          <AnimatePresence initial={false}>
            {tags.map((tag) => (
              <motion.span
                key={tag}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: reduceMotion ? 0 : 0.12 }}
                className="flex h-7 items-center gap-1 rounded-full bg-primary/10 pl-2.5 pr-1 text-xs font-semibold text-primary"
              >
                {tag}
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); remove(tag); }}
                  aria-label={`Remove ${tag}`}
                  className="flex h-5 w-5 items-center justify-center rounded-full transition-colors hover:bg-primary/20"
                >
                  <DiX size={10} />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
          <input
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); add(text); }
              else if (e.key === "Backspace" && !text && tags.length) remove(tags[tags.length - 1]);
            }}
            placeholder={tags.length ? "" : placeholder}
            aria-label={label}
            className="h-7 min-w-24 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        {matches.length > 0 && (
          <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Suggestions">
            {matches.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => add(s)}
                  className="flex h-8 items-center rounded-full border border-dashed border-border px-2.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-1.5 text-[11px] text-muted-foreground" aria-live="polite">
          {tags.length} of {max} tags
        </p>
      </div>
    );
  }
);
TagInput.displayName = "TagInput";

export { TagInput };
