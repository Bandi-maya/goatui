"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TocItem {
  id: string;
  label: string;
  /** Heading level 2 or 3; 3 is indented. */
  level?: 2 | 3;
}

export interface TableOfContentsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect" | "title"> {
  items?: TocItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  title?: string;
}

/** Docs right-rail table of contents with active-section marker. */
export const TableOfContents = React.forwardRef<HTMLElement, TableOfContentsProps>(function TableOfContents(
  { className, items = [], activeId, onSelect, title = "On this page", ...props }, ref
) {
  return (
    <nav ref={ref} aria-label={title} className={cn("w-full", className)} {...props}>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
      <ul className="mt-3 space-y-1 border-s border-border">
        {items.map((item) => {
          const on = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                onClick={() => onSelect?.(item.id)}
                className={cn(
                  "-ms-px block border-s-2 py-1 text-sm transition-colors",
                  item.level === 3 ? "ps-6" : "ps-3",
                  FOCUS_RING,
                  on ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
