"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Hashtag {
  id: string;
  tag: string;
  countLabel?: string;
}

export interface HashtagChipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  hashtags?: Hashtag[];
  selected?: string[];
  onChange?: (selected: string[]) => void;
}

const DEFAULT_HASHTAGS: Hashtag[] = [
  { id: "ht-1", tag: "designsystems", countLabel: "12k" },
  { id: "ht-2", tag: "tailwindcss", countLabel: "8.4k" },
  { id: "ht-3", tag: "reactjs", countLabel: "31k" },
  { id: "ht-4", tag: "uiengineering", countLabel: "2.1k" },
  { id: "ht-5", tag: "buildinpublic", countLabel: "44k" },
];

const HashtagChipRow = React.forwardRef<HTMLDivElement, HashtagChipRowProps>(
  ({ className, hashtags = DEFAULT_HASHTAGS, selected = [], onChange, ...props }, ref) => {
    const [active, setActive] = React.useState<string[]>(selected);
    const toggle = (id: string) => {
      const next = active.includes(id) ? active.filter((a) => a !== id) : [...active, id];
      setActive(next);
      onChange?.(next);
    };
    return (
      <div
        ref={ref}
        role="group"
        aria-label="Hashtags"
        className={cn("flex w-full max-w-full flex-wrap items-center gap-1.5", className)}
        {...props}
      >
        {hashtags.map((h) => {
          const on = active.includes(h.id);
          return (
            <button
              key={h.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(h.id)}
              className={cn(
                "flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors",
                on
                  ? "border-primary bg-primary/10 font-medium text-primary"
                  : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              <span>#{h.tag}</span>
              {h.countLabel ? (
                <span className={cn("text-[10px] tabular-nums", on ? "text-primary" : "text-muted-foreground")}>
                  {h.countLabel}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    );
  }
);
HashtagChipRow.displayName = "HashtagChipRow";

export { HashtagChipRow };
