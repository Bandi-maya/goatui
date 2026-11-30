"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface TocItem { /** The id of the heading element on the page. */ id: string; label: string; /** 1 for top level, 2 for nested. */ level?: 1 | 2 }

export interface ScrollSpyTocProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: TocItem[];
  /** Controlled active heading id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Turn the page observer off, so only clicks change the active item. */
  observe?: boolean;
  /** Pixels of the viewport top to ignore, such as a sticky header. */
  topOffset?: number;
}

/** A table of contents that follows the page. The heading nearest the top of the viewport is highlighted; clicking scrolls to it. */
const ScrollSpyToc = React.forwardRef<HTMLElement, ScrollSpyTocProps>(({ items, value, defaultValue, onValueChange, observe = true, topOffset = 80, className, ...props }, ref) => {
  const [active, setActive] = useControllable<string>(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  React.useEffect(() => {
    if (!observe || typeof IntersectionObserver === "undefined") return;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: "-" + topOffset + "px 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items, observe, topOffset, setActive]);
  return (
    <nav ref={ref} aria-label="On this page" className={cn("w-56 max-w-full", className)} {...props}>
      <ul className="m-0 list-none border-l border-border p-0">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id} className="relative">
              <a href={"#" + it.id} aria-current={on ? "location" : undefined} onClick={(e) => { const el = document.getElementById(it.id); if (el) { e.preventDefault(); el.scrollIntoView?.({ behavior: "smooth", block: "start" }); } setActive(it.id); }} className={cn("-ml-px flex min-h-11 no-underline items-center border-l-2 text-sm transition-[color,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.level === 2 ? "pl-7" : "pl-4", on ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>{it.label}</a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
ScrollSpyToc.displayName = "ScrollSpyToc";

export { ScrollSpyToc };
