"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface ReplyContextBarProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Who is being replied to. Hides the bar when empty. */
  author: string | null;
  /** Excerpt of the message. */
  excerpt?: string;
  /** Called when the bar is dismissed. */
  onDismiss?: () => void;
}

/** Bar above a composer showing the message being replied to. */
export const ReplyContextBar = React.forwardRef<HTMLDivElement, ReplyContextBarProps>(
  ({ author, excerpt, onDismiss, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <AnimatePresence initial={false}>
        {author && (
          <motion.div
            key={author}
            className="flex items-center gap-3 rounded-xl border border-border bg-card py-2 pl-3 pr-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={springSnappy}
          >
            <span aria-hidden="true" className="h-8 w-0.5 rounded-full bg-primary" />
            <span className="grid min-w-0 flex-1 leading-tight">
              <span className="text-xs font-semibold text-primary">Replying to {author}</span>
              {excerpt && <span className="truncate text-xs text-muted-foreground">{excerpt}</span>}
            </span>
            <button
              type="button"
              aria-label="Cancel reply"
              onClick={onDismiss}
              className="grid size-7 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <XIcon width={14} height={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
);
ReplyContextBar.displayName = "ReplyContextBar";
