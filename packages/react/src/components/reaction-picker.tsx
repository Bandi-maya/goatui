"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReactionOption {
  /** The emoji character or any short string. */
  emoji: string;
  /** Accessible name, e.g. "Love". */
  label: string;
}

export const DEFAULT_REACTIONS: readonly ReactionOption[] = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "😂", label: "Haha" },
  { emoji: "😮", label: "Wow" },
  { emoji: "😢", label: "Sad" },
  { emoji: "🙏", label: "Thanks" },
];

export interface ReactionPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  options?: readonly ReactionOption[];
  value?: string | null;
  defaultValue?: string | null;
  /** Called with the emoji, or null when the current reaction is pressed again. */
  onValueChange?: (emoji: string | null) => void;
  "aria-label"?: string;
}

/** Tray of reactions. Radio semantics: one choice, arrow keys move, pressing the chosen one clears it. */
const ReactionPicker = React.forwardRef<HTMLDivElement, ReactionPickerProps>(
  ({ options = DEFAULT_REACTIONS, value, defaultValue = null, onValueChange, className, "aria-label": ariaLabel = "Reactions", ...props }, ref) => {
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const current = value === undefined ? inner : value;
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const set = (e: string | null) => {
      if (value === undefined) setInner(e);
      onValueChange?.(e);
    };
    const focusIndex = current ? Math.max(0, options.findIndex((o) => o.emoji === current)) : 0;
    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label={ariaLabel}
        onKeyDown={(ev) => {
          const i = refs.current.findIndex((b) => b === document.activeElement);
          if (i < 0) return;
          let n = -1;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") n = (i + 1) % options.length;
          if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") n = (i - 1 + options.length) % options.length;
          if (n >= 0) {
            ev.preventDefault();
            refs.current[n]?.focus();
          }
        }}
        className={cn("inline-flex gap-1 rounded-full border border-border bg-popover p-1 shadow-sm", className)}
        {...props}
      >
        {options.map((o, i) => (
          <button
            key={o.emoji}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={current === o.emoji}
            aria-label={o.label}
            tabIndex={i === focusIndex ? 0 : -1}
            onClick={() => set(current === o.emoji ? null : o.emoji)}
            className={cn(
              "flex size-10 cursor-pointer items-center justify-center rounded-full text-xl transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100",
              current === o.emoji && "bg-accent"
            )}
          >
            <span aria-hidden>{o.emoji}</span>
          </button>
        ))}
      </div>
    );
  }
);
ReactionPicker.displayName = "ReactionPicker";

export { ReactionPicker };
