"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FxCheck, FxChevronDown } from "./forms-extras-shared";

export interface TagFilterTag {
  id: string;
  label: string;
  count?: number;
}

export interface TagFilterDropdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "defaultSelected"> {
  tags?: TagFilterTag[];
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
  label?: string;
}

const DEFAULT_TAGS: TagFilterTag[] = [
  { id: "ui", label: "UI", count: 18 },
  { id: "motion", label: "Motion", count: 9 },
  { id: "forms", label: "Forms", count: 12 },
  { id: "docs", label: "Docs", count: 6 },
  { id: "a11y", label: "Accessibility", count: 4 },
];

const TagFilterDropdown = React.forwardRef<HTMLDivElement, TagFilterDropdownProps>(
  ({ className, tags = DEFAULT_TAGS, selected, defaultSelected = [], onChange, label = "Filter by tag", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState<string[]>(defaultSelected);
    const current = selected ?? inner;
    const rootRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      if (!open) return;
      const onDoc = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      const onEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("keydown", onEsc);
      return () => {
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onEsc);
      };
    }, [open]);

    const toggle = (id: string) => {
      const next = current.includes(id) ? current.filter((t) => t !== id) : [...current, id];
      if (selected === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative inline-block text-left", className)}
        {...props}
      >
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
        >
          {label}
          {current.length > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {current.length}
            </span>
          )}
          <FxChevronDown size={13} className={cn("text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
              role="listbox"
              aria-multiselectable="true"
              aria-label={label}
              className="absolute left-0 z-20 mt-1.5 w-56 rounded-md border border-border bg-popover p-1 shadow-lg"
            >
              {tags.map((tag) => {
                const on = current.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    role="option"
                    aria-selected={on}
                    onClick={() => toggle(tag.id)}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-sm px-2.5 text-left text-xs transition-colors hover:bg-muted"
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                        on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                      )}
                    >
                      {on && <FxCheck size={10} strokeWidth={3} />}
                    </span>
                    <span className="flex-1 font-medium text-foreground">{tag.label}</span>
                    {tag.count !== undefined && <span className="text-[10px] tabular-nums text-muted-foreground">{tag.count}</span>}
                  </button>
                );
              })}
              {current.length > 0 && (
                <button
                  type="button"
                  onClick={() => { if (selected === undefined) setInner([]); onChange?.([]); }}
                  className="mt-1 flex min-h-9 w-full items-center justify-center rounded-sm border-t border-border px-2.5 pt-2 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  Clear all
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
TagFilterDropdown.displayName = "TagFilterDropdown";

export { TagFilterDropdown };
