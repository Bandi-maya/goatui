"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";
import { XIcon } from "../lib/icons";

export interface TagInputPropsHx extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Suggestion pool. */
  options: string[];
  /** Current tags. */
  tags: string[];
  /** Called with the new tag list. */
  onTagsChange?: (tags: string[]) => void;
  /** Allow creating values outside the pool. */
  allowCreate?: boolean;
  /** Input placeholder and accessible name. */
  placeholder?: string;
  /** Max suggestions shown. */
  limit?: number;
}

/** Tag field with a filtered suggestion list, keyboard navigation and optional create. */
export const TagInputHx = React.forwardRef<HTMLDivElement, TagInputPropsHx>(
  ({ options, tags, onTagsChange, allowCreate = true, placeholder = "Add a tag", limit = 5, className, ...props }, ref) => {
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState(false);
    const [hi, setHi] = React.useState(0);
    const uid = React.useId();
    const opts = options.filter((p) => !tags.includes(p) && p.toLowerCase().includes(q.trim().toLowerCase()));
    const canCreate =
      allowCreate &&
      q.trim().length > 0 &&
      !tags.some((x) => x.toLowerCase() === q.trim().toLowerCase()) &&
      !opts.some((o) => o.toLowerCase() === q.trim().toLowerCase());
    const items = [...opts, ...(canCreate ? [`Create "${q.trim()}"`] : [])].slice(0, limit);
    const add = (label: string) => {
      const v = label.startsWith('Create "') ? q.trim() : label;
      if (!v) return;
      onTagsChange?.([...tags, v]);
      setQ("");
      setHi(0);
    };
    const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setOpen(true);
        setHi((h) => Math.min(items.length - 1, h + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHi((h) => Math.max(0, h - 1));
      } else if (e.key === "Enter" && items[hi]) {
        e.preventDefault();
        add(items[hi]);
      } else if (e.key === "Escape") setOpen(false);
      else if (e.key === "Backspace" && !q && tags.length) onTagsChange?.(tags.slice(0, -1));
    };
    return (
      <div ref={ref} className={cn("relative w-full max-w-80", className)} {...props}>
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-input bg-card px-2 py-1.5 focus-within:ring-2 focus-within:ring-ring">
          <AnimatePresence initial={false} mode="popLayout">
            {tags.map((x) => (
              <motion.span
                key={x}
                layout
                className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={springSoft}
              >
                {x}
                <button
                  type="button"
                  aria-label={`Remove ${x}`}
                  className="grid size-3.5 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => onTagsChange?.(tags.filter((v) => v !== x))}
                >
                  <XIcon width={11} height={11} strokeWidth={2.5} />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
          <input
            role="combobox"
            aria-expanded={open && items.length > 0}
            aria-controls={uid}
            aria-autocomplete="list"
            aria-activedescendant={open && items[hi] ? `${uid}-${hi}` : undefined}
            aria-label={placeholder}
            placeholder={tags.length ? "" : placeholder}
            className="min-w-20 flex-1 appearance-none border-0 bg-transparent px-1 py-0.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
              setHi(0);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={onKey}
          />
        </div>
        <AnimatePresence>
          {open && items.length > 0 && (
            <motion.ul
              id={uid}
              role="listbox"
              className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-lg"
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={springSoft}
            >
              {items.map((o, i) => (
                <li
                  key={o}
                  id={`${uid}-${i}`}
                  role="option"
                  aria-selected={i === hi}
                  className={cn(
                    "relative cursor-pointer rounded-md px-2.5 py-1.5 text-sm text-popover-foreground",
                    i === hi && "bg-accent text-accent-foreground"
                  )}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    add(o);
                  }}
                  onPointerEnter={() => setHi(i)}
                >
                  {o}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
TagInputHx.displayName = "TagInputHx";
