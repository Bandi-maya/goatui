"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SnapSectionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Section labels for the indicator dots. */
  labels: string[];
  /** One child per section; each is sized to the container. */
  children: React.ReactNode;
}

/** A full-height vertical scroll-snap container whose dots track and steer the active section. */
const SnapSections = React.forwardRef<HTMLDivElement, SnapSectionsProps>(
  ({ labels, children, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const trackRef = React.useRef<HTMLDivElement>(null);
    const [active, setActive] = React.useState(0);
    const items = React.Children.toArray(children);

    const onScroll = () => {
      const el = trackRef.current;
      if (!el || el.clientHeight === 0) return;
      setActive(Math.min(items.length - 1, Math.round(el.scrollTop / el.clientHeight)));
    };

    const go = (i: number) => {
      const el = trackRef.current;
      if (el) el.scrollTo({ top: i * el.clientHeight, behavior: reduce ? "auto" : "smooth" });
    };

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div
          ref={trackRef}
          data-testid="snap-track"
          onScroll={onScroll}
          className="h-full max-h-screen snap-y snap-mandatory overflow-y-auto"
        >
          {items.map((child, i) => (
            <section key={i} aria-label={labels[i] ?? `Section ${i + 1}`} className="flex h-full min-h-full snap-start items-center justify-center">
              {child}
            </section>
          ))}
        </div>
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={labels[i] ?? `Section ${i + 1}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className={cn(
                "h-2 w-2 rounded-full border border-foreground/40 transition-colors",
                i === active ? "bg-foreground" : "bg-transparent"
              )}
            />
          ))}
        </div>
      </div>
    );
  }
);
SnapSections.displayName = "SnapSections";

export { SnapSections };
