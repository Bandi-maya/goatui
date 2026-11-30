"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface HashTag {
  label: string;
  count?: number;
}

export interface HashTagCloudProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Tags. Counts expand on hover, focus or tap. */
  tags: HashTag[];
  /** Called when a tag is clicked. */
  onTagClick?: (label: string) => void;
}

/** Hashtags that expand to show their post counts. */
export const HashTagCloud = React.forwardRef<HTMLDivElement, HashTagCloudProps>(
  ({ tags, onTagClick, className, ...props }, ref) => {
    const [on, setOn] = React.useState<string | null>(null);
    return (
      <div ref={ref} className={cn("flex max-w-96 flex-wrap gap-2", className)} onPointerLeave={() => setOn(null)} {...props}>
        {tags.map(({ label, count }) => {
          const openTag = on === label && count !== undefined;
          return (
            <motion.button
              key={label}
              type="button"
              layout
              transition={springSoft}
              aria-label={count !== undefined ? `#${label}, ${count.toLocaleString("en-US")} posts` : `#${label}`}
              className="flex h-8 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
              onPointerEnter={() => setOn(label)}
              onFocus={() => setOn(label)}
              onBlur={() => setOn(null)}
              onClick={() => {
                setOn(openTag ? null : label);
                onTagClick?.(label);
              }}
            >
              <motion.span layout="position" transition={springSoft}>
                #{label}
              </motion.span>
              <AnimatePresence initial={false}>
                {openTag && (
                  <motion.span
                    className="overflow-hidden whitespace-nowrap text-[10px] tabular-nums text-muted-foreground"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={springSoft}
                  >
                    {count!.toLocaleString("en-US")}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    );
  }
);
HashTagCloud.displayName = "HashTagCloud";
