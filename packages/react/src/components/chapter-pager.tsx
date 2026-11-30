"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface PagerChapter {
  id: string;
  label: string;
}

export interface ChapterPagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  chapters: readonly PagerChapter[];
  /** Controlled chapter index, 0-based. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** Named chapters, each with a bar that fills as you move past it. */
const ChapterPager = React.forwardRef<HTMLElement, ChapterPagerProps>(({ chapters, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
  const [i, setI] = useControllable(index, defaultIndex, onIndexChange);
  return (
    <nav ref={ref} aria-label="Chapters" className={cn("flex w-full gap-2", className)} {...props}>
      {chapters.map((c, k) => (
        <button key={c.id} type="button" aria-current={k === i ? "page" : undefined} onClick={() => setI(k)} className="group min-w-0 flex-1 rounded-md py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className={cn("block truncate text-xs transition-colors", k === i ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{c.label}</span>
          <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-border">
            <span className={cn("block h-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out", k <= i ? "scale-x-100" : "scale-x-0")} />
          </span>
        </button>
      ))}
    </nav>
  );
});
ChapterPager.displayName = "ChapterPager";

export { ChapterPager };
