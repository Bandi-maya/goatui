"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface BulkActionCatalog {
  id: string;
  label: string;
  tone?: "default" | "destructive";
}

export interface BulkActionBarPropsCatalog extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  noun?: string;
  actions?: BulkActionCatalog[];
  onAction?: (id: BulkActionCatalog["id"]) => void;
  onClear?: () => void;
}

const DEFAULT_ACTIONS: BulkActionCatalog[] = [
  { id: "archive", label: "Archive" },
  { id: "export", label: "Export" },
  { id: "delete", label: "Delete", tone: "destructive" },
];

const BulkActionBarCatalog = React.forwardRef<HTMLDivElement, BulkActionBarPropsCatalog>(
  ({ className, count = 3, noun = "rows", actions = DEFAULT_ACTIONS, onAction, onClear, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    return (
      <div
        ref={ref}
        role="toolbar"
        aria-label="Bulk actions"
        className={cn(
          "flex w-full max-w-full flex-wrap items-center gap-1 rounded-md border border-border bg-card px-3 py-2",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <motion.span
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="contents"
        >
        <span className="mr-1 text-sm tabular-nums text-foreground">
          <span className="font-medium">{count}</span> <span className="text-muted-foreground">{noun} selected</span>
        </span>
        <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden />
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onAction?.(a.id)}
            className={cn(
              "min-h-11 rounded px-2 text-sm transition-colors duration-150",
              a.tone === "destructive"
                ? "text-destructive hover:bg-destructive/10"
                : "text-foreground hover:bg-muted"
            )}
          >
            {a.label}
          </button>
        ))}
        <button
          type="button"
          aria-label="Clear selection"
          onClick={() => onClear?.()}
          className="ml-auto grid h-11 w-11 place-items-center rounded text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
        >
          <XIcon className="h-4 w-4" />
        </button>
        </motion.span>
      </div>
    );
  }
);
BulkActionBarCatalog.displayName = "BulkActionBarCatalog";

export { BulkActionBarCatalog };
