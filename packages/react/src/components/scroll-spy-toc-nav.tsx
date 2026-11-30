"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TocItem {
  /** Id of the element to watch and scroll to. */
  id: string;
  label: string;
  /** Indent level, 0 or 1. */
  level?: 0 | 1;
}

export interface ScrollSpyTocNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: readonly TocItem[];
  /** Controlled active id. */
  value?: string;
  onValueChange?: (id: string) => void;
  /** Scroll container to observe. Defaults to the viewport. */
  root?: React.RefObject<HTMLElement | null>;
  /** Distance from the top of the root where a section counts as current. */
  offset?: number;
  heading?: string;
}

/** On this page list. A marker follows the section being read; clicking scrolls to it. */
const ScrollSpyTocNav = React.forwardRef<HTMLElement, ScrollSpyTocNavProps>(
  ({ items, value, onValueChange, root, offset = 80, heading = "On this page", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(items[0]?.id);
    const active = value ?? inner;
    const lock = React.useRef(0);

    const set = React.useCallback(
      (id: string) => {
        setInner(id);
        onValueChange?.(id);
      },
      [onValueChange]
    );

    React.useEffect(() => {
      if (typeof IntersectionObserver === "undefined") return;
      const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
      if (!els.length) return;
      const seen = new Set<string>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id);
          if (Date.now() < lock.current) return;
          const first = items.find((i) => seen.has(i.id));
          if (first) set(first.id);
        },
        { root: root?.current ?? null, rootMargin: `-${offset}px 0px -55% 0px` }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }, [items, root, offset, set]);

    const go = (id: string) => {
      lock.current = Date.now() + 700;
      set(id);
      document.getElementById(id)?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    };
    const idx = Math.max(0, items.findIndex((i) => i.id === active));

    return (
      <nav ref={ref} aria-label={heading} className={cn("w-56 max-w-full", className)} {...props}>
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{heading}</p>
        <ul className="relative flex flex-col border-l border-border">
          <span aria-hidden className="absolute -left-px top-0 w-0.5 rounded-full bg-primary transition-transform duration-200 ease-out" style={{ height: 36, transform: `translateY(${idx * 36}px)` }} />
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={i.id === active ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(i.id);
                }}
                style={{ height: 36 }}
                className={cn("flex items-center rounded-r-md pr-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i.level === 1 ? "pl-6" : "pl-3", i.id === active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                <span className="truncate">{i.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
);
ScrollSpyTocNav.displayName = "ScrollSpyTocNav";

export { ScrollSpyTocNav };
