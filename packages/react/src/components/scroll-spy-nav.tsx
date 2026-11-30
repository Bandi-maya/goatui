"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollSpyItem {
  /** DOM id of the section to watch. */
  id: string;
  label: string;
}

export interface ScrollSpyNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: readonly ScrollSpyItem[];
  /** Scroll container the sections live in. Defaults to the viewport. */
  root?: React.RefObject<HTMLElement | null>;
  /** "dots" shows small dots with the label on hover and focus. "list" shows text. */
  variant?: "dots" | "list";
  onActiveChange?: (id: string) => void;
}

/** Navigation that highlights the section currently in view and scrolls to a section on click. */
const ScrollSpyNav = React.forwardRef<HTMLElement, ScrollSpyNavProps>(({ items, root, variant = "dots", onActiveChange, className, ...props }, ref) => {
  const [active, setActive] = React.useState(items[0]?.id ?? "");
  const reduce = useReducedMotion();
  const cb = React.useRef(onActiveChange);
  cb.current = onActiveChange;
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) {
          setActive(hit.target.id);
          cb.current?.(hit.target.id);
        }
      },
      { root: root?.current ?? null, rootMargin: "-40% 0px -55% 0px", threshold: [0, 1] }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items, root]);
  return (
    <nav ref={ref} aria-label="On this page" className={cn("flex", variant === "dots" ? "flex-col items-end gap-1" : "flex-col gap-1", className)} {...props}>
      {items.map((i) => {
        const on = active === i.id;
        return (
          <button
            key={i.id}
            type="button"
            aria-current={on ? "true" : undefined}
            aria-label={variant === "dots" ? i.label : undefined}
            onClick={() => {
              setActive(i.id);
              document.getElementById(i.id)?.scrollIntoView?.({ behavior: reduce ? "auto" : "smooth", block: "start" });
            }}
            className={cn(
              "group flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {variant === "dots" ? (
              <>
                <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs opacity-0 transition-all duration-200 group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:max-w-32 group-focus-visible:opacity-100" aria-hidden>
                  {i.label}
                </span>
                <span aria-hidden className={cn("rounded-full transition-all duration-200", on ? "h-2.5 w-2.5 bg-primary" : "h-1.5 w-1.5 bg-muted-foreground/50")} />
              </>
            ) : (
              <span className={cn(on && "font-semibold")}>{i.label}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
});
ScrollSpyNav.displayName = "ScrollSpyNav";
export { ScrollSpyNav };
