"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";
import { XIcon } from "../lib/icons";

export interface RemovableTagsProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Current tags. */
  tags: string[];
  /** Called with the new list after a removal. */
  onTagsChange?: (tags: string[]) => void;
  /** Full pool for the restore button. Omit to hide restore. */
  pool?: string[];
  /** Group label. */
  label?: string;
}

/** Removable tags with layout animation; Delete or Backspace removes a focused tag. */
export const RemovableTags = React.forwardRef<HTMLDivElement, RemovableTagsProps>(
  ({ tags, onTagsChange, pool, label = "Tags", className, ...props }, ref) => {
    const remove = (x: string) => onTagsChange?.(tags.filter((v) => v !== x));
    return (
      <div ref={ref} className={cn("w-full max-w-80", className)} {...props}>
        <ul className="m-0 list-none p-0 flex flex-wrap gap-2" aria-label={label}>
          <AnimatePresence mode="popLayout" initial={false}>
            {tags.map((x) => (
              <motion.li
                key={x}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, filter: "blur(2px)" }}
                transition={springSoft}
                className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Delete" || e.key === "Backspace") {
                    e.preventDefault();
                    remove(x);
                  }
                }}
              >
                <span>{x}</span>
                <button
                  type="button"
                  aria-label={`Remove ${x}`}
                  className="grid size-4 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => remove(x)}
                >
                  <XIcon width={12} height={12} strokeWidth={2.5} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
            {tags.length}{pool ? ` of ${pool.length}` : ""}
          </span>
          {pool && (
            <button
              type="button"
              className="appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              disabled={tags.length === pool.length && pool.every((p) => tags.includes(p))}
              onClick={() => onTagsChange?.([...pool])}
            >
              Restore
            </button>
          )}
        </div>
      </div>
    );
  }
);
RemovableTags.displayName = "RemovableTags";
