"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon } from "../lib/icons";

export interface VisibilityColumnCatalog {
  id: string;
  label: string;
}

export interface ColumnVisibilityMenuPropsCatalog extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "hidden"> {
  columns?: VisibilityColumnCatalog[];
  hidden?: string[];
  onChange?: (hidden: string[]) => void;
}

const DEFAULT_COLUMNS: VisibilityColumnCatalog[] = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "role", label: "Role" },
  { id: "active", label: "Last active" },
  { id: "plan", label: "Plan" },
];

const ColumnVisibilityMenuCatalog = React.forwardRef<HTMLDivElement, ColumnVisibilityMenuPropsCatalog>(
  ({ className, columns = DEFAULT_COLUMNS, hidden: hiddenProp, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState<string[]>(["plan"]);
    const hidden = hiddenProp ?? inner;

    const commit = (next: string[]) => {
      if (hiddenProp === undefined) setInner(next);
      onChange?.(next);
    };
    const toggle = (id: string) =>
      commit(hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id]);

    return (
      <div ref={ref} className={cn("relative inline-block text-left", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors duration-150 hover:bg-muted"
        >
          <EyeIcon className="h-4 w-4 text-muted-foreground" />
          Columns
          {hidden.length > 0 && (
            <span className="rounded bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">{hidden.length} hidden</span>
          )}
        </button>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="menu"
            aria-label="Column visibility"
            className="absolute right-0 z-10 mt-2 w-56 rounded-md border border-border bg-card p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
          >
            {columns.map((c) => {
              const isHidden = hidden.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={!isHidden}
                  onClick={() => toggle(c.id)}
                  className="flex min-h-11 w-full items-center gap-2 rounded px-2 text-left text-sm transition-colors duration-150 hover:bg-muted"
                >
                  {isHidden ? (
                    <EyeOffIcon className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <EyeIcon className="h-4 w-4 text-foreground" />
                  )}
                  <span className={cn(isHidden && "text-muted-foreground line-through decoration-border")}>{c.label}</span>
                </button>
              );
            })}
            <div className="mt-1 border-t border-dashed border-border pt-1">
              <button
                type="button"
                onClick={() => commit([])}
                className="flex min-h-11 w-full items-center rounded px-2 text-left text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                Show all columns
              </button>
            </div>
          </motion.div>
        )}
      </div>
    );
  }
);
ColumnVisibilityMenuCatalog.displayName = "ColumnVisibilityMenuCatalog";

export { ColumnVisibilityMenuCatalog };
