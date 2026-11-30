"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface FadePillStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Scrollable strip of pills. Edges fade only on the side that has more, and the active pill scrolls into view. */
const FadePillStrip = React.forwardRef<HTMLDivElement, FadePillStripProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const scroller = React.useRef<HTMLUListElement>(null);
  const [edge, setEdge] = React.useState({ start: false, end: false });
  const measure = React.useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft > 2, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  }, []);
  React.useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, items.length]);
  const pick = (id: string, el: HTMLElement) => {
    setCur(id);
    el.scrollIntoView?.({ inline: "center", block: "nearest", behavior: "smooth" });
  };
  const m = `linear-gradient(to right, ${edge.start ? "transparent, #000 28px" : "#000, #000 0"}, ${edge.end ? "#000 calc(100% - 28px), transparent" : "#000 100%, #000"})`;
  return (
    <div ref={ref} className={cn("relative min-w-0 max-w-full", className)} {...props}>
      <ul ref={scroller} onScroll={measure} style={{ maskImage: m, WebkitMaskImage: m }} className="m-0 list-none p-0 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => {
          const active = it.id === cur;
          return (
            <li key={it.id} className="shrink-0">
              <button type="button" disabled={it.disabled} aria-current={active ? "true" : undefined} onClick={(e) => pick(it.id, e.currentTarget)} className={cn("inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground [@media(hover:hover)]:hover:bg-muted", it.disabled && "opacity-50")}>
                {it.icon}
                {it.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
FadePillStrip.displayName = "FadePillStrip";

export { FadePillStrip };
