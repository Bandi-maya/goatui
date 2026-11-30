"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ScrollSpyItem {
  /** id of the section element to track. */
  id: string;
  label: string;
}

export interface ScrollSpyDotsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: ScrollSpyItem[];
  /** Controlled active id. When omitted the active dot follows scroll. */
  active?: string;
  onActiveChange?: (id: string) => void;
  orientation?: "vertical" | "horizontal";
}

/** Dot navigation that highlights the section in view and scrolls to a section on click. */
const ScrollSpyDots = React.forwardRef<HTMLElement, ScrollSpyDotsProps>(
  ({ items, active, onActiveChange, orientation = "vertical", className, ...props }, ref) => {
    const [cur, setCur] = React.useState(items[0]?.id ?? "");
    const value = active ?? cur;
    React.useEffect(() => {
      if (typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        (entries) => {
          const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (hit) {
            setCur(hit.target.id);
            onActiveChange?.(hit.target.id);
          }
        },
        { threshold: [0.3, 0.6] }
      );
      items.forEach((it) => {
        const el = document.getElementById(it.id);
        if (el) io.observe(el);
      });
      return () => io.disconnect();
    }, [items, onActiveChange]);
    return (
      <nav ref={ref} aria-label="Sections" className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row", className)} {...props}>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-label={it.label}
            aria-current={value === it.id ? "true" : undefined}
            onClick={() => {
              setCur(it.id);
              onActiveChange?.(it.id);
              document.getElementById(it.id)?.scrollIntoView?.({ behavior: "smooth", block: "start" });
            }}
            className={cn(
              "size-2.5 rounded-full border border-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              value === it.id ? "scale-125 bg-primary" : "bg-transparent"
            )}
          />
        ))}
      </nav>
    );
  }
);
ScrollSpyDots.displayName = "ScrollSpyDots";
export { ScrollSpyDots };
