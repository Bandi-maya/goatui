"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { NavItem } from "./nav-types";

export interface HideOnScrollNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Scroll container to watch. Defaults to the window. */
  scrollRef?: React.RefObject<HTMLElement | null>;
  /** Scroll distance in px before the bar may hide. */
  threshold?: number;
  /** Controlled hidden state. */
  hidden?: boolean;
  onHiddenChange?: (hidden: boolean) => void;
}

/** Sticky navbar that slides away while scrolling down and returns on any upward scroll. */
const HideOnScrollNavbar = React.forwardRef<HTMLElement, HideOnScrollNavbarProps>(
  ({ brand, items, value, defaultValue, onValueChange, scrollRef, threshold = 64, hidden, onHiddenChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const [innerHidden, setInnerHidden] = React.useState(false);
    const active = value ?? inner;
    const isHidden = hidden ?? innerHidden;
    const last = React.useRef(0);

    React.useEffect(() => {
      const target: HTMLElement | Window = scrollRef?.current ?? window;
      const pos = () => ("scrollY" in target ? target.scrollY : target.scrollTop);
      last.current = pos();
      const onScroll = () => {
        const y = pos();
        const dy = y - last.current;
        if (Math.abs(dy) < 4) return;
        const next = dy > 0 && y > threshold;
        last.current = y;
        setInnerHidden(next);
        onHiddenChange?.(next);
      };
      target.addEventListener("scroll", onScroll, { passive: true });
      return () => target.removeEventListener("scroll", onScroll);
    }, [scrollRef, threshold, onHiddenChange]);

    return (
      <nav
        ref={ref}
        aria-label="Main"
        data-hidden={isHidden}
        className={cn("sticky top-0 z-30 w-full border-b border-border bg-card/95 text-card-foreground backdrop-blur transition-transform duration-200 ease-out", isHidden && "-translate-y-full", className)}
        {...props}
      >
        <div className="mx-auto flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">{brand}</div>
          <ul className="flex items-center gap-0.5 overflow-x-auto">
            {items.map((it) => (
              <li key={it.id}>
                <button
                  type="button"
                  tabIndex={isHidden ? -1 : 0}
                  aria-current={it.id === active ? "page" : undefined}
                  onClick={() => {
                    if (value === undefined) setInner(it.id);
                    onValueChange?.(it.id);
                  }}
                  className={cn("h-10 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === active ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {it.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    );
  }
);
HideOnScrollNavbar.displayName = "HideOnScrollNavbar";

export { HideOnScrollNavbar };
