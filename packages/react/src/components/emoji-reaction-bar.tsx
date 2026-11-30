"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface Reaction {
  emoji: string;
  count: number;
  /** Whether the current user reacted. */
  reacted?: boolean;
}

export interface EmojiReactionBarProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Reactions on the message. */
  reactions: Reaction[];
  /** Emoji offered by the add button. */
  palette?: string[];
  /** Called with the emoji to toggle. */
  onToggle?: (emoji: string) => void;
}

/** Reaction chips with counts that roll, and an add button that opens a palette. */
export const EmojiReactionBar = React.forwardRef<HTMLDivElement, EmojiReactionBarProps>(
  ({ reactions, palette = ["\uD83D\uDC4D", "\u2764\uFE0F", "\uD83C\uDF89", "\uD83D\uDE02", "\uD83D\uDE80"], onToggle, className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    return (
      <div ref={ref} className={cn("flex flex-wrap items-center gap-1.5", className)} {...props}>
        {reactions.map((r) => (
          <motion.button
            key={r.emoji}
            type="button"
            layout
            aria-pressed={!!r.reacted}
            aria-label={`${r.emoji} ${r.count}${r.reacted ? ", you reacted" : ""}`}
            whileTap={{ scale: 0.92 }}
            transition={springSnappy}
            onClick={() => onToggle?.(r.emoji)}
            className={cn(
              "inline-flex h-7 appearance-none items-center gap-1 rounded-full border px-2 text-xs font-semibold tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              r.reacted ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:bg-secondary"
            )}
          >
            <span aria-hidden="true">{r.emoji}</span>
            <span className="relative inline-grid overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={r.count} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={springSnappy}>
                  {r.count}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>
        ))}
        <button
          type="button"
          aria-expanded={open}
          aria-label="Add reaction"
          onClick={() => setOpen((v) => !v)}
          className="grid size-7 appearance-none place-items-center rounded-full border border-dashed border-border bg-transparent p-0 text-sm text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "\u2212" : "+"}
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              role="group"
              aria-label="Pick a reaction"
              className="flex gap-0.5 rounded-full border border-border bg-card p-0.5"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={springSnappy}
            >
              {palette.map((e) => (
                <button
                  key={e}
                  type="button"
                  aria-label={`React with ${e}`}
                  onClick={() => { onToggle?.(e); setOpen(false); }}
                  className="grid size-7 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-sm outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hover:scale-100"
                >
                  {e}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
EmojiReactionBar.displayName = "EmojiReactionBar";
