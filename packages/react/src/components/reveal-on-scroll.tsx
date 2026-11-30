"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface RevealOnScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Distance in px the child travels while revealing. */
  distance?: number;
  /** Delay in ms. */
  delay?: number;
  /** Reveal once, or each time it enters the viewport. */
  once?: boolean;
  /** Fraction of the element that must be visible. */
  threshold?: number;
}

const offset = (d: NonNullable<RevealOnScrollProps["direction"]>, n: number) =>
  d === "up" ? `translate3d(0, ${n}px, 0)` : d === "down" ? `translate3d(0, ${-n}px, 0)` : d === "left" ? `translate3d(${n}px, 0, 0)` : d === "right" ? `translate3d(${-n}px, 0, 0)` : "none";

/** Fades content in when it scrolls into view. Renders visible when IntersectionObserver is missing. */
const RevealOnScroll = React.forwardRef<HTMLDivElement, RevealOnScrollProps>(
  ({ direction = "up", distance = 24, delay = 0, once = true, threshold = 0.15, className, style, children, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement | null>(null);
    const [seen, setSeen] = React.useState(() => typeof IntersectionObserver === "undefined");
    React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
    React.useEffect(() => {
      const el = inner.current;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (en.isIntersecting) {
              setSeen(true);
              if (once) io.disconnect();
            } else if (!once) setSeen(false);
          }
        },
        { threshold }
      );
      io.observe(el);
      return () => io.disconnect();
    }, [once, threshold]);
    return (
      <div
        ref={inner}
        data-revealed={seen}
        className={cn("transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none", className)}
        style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : offset(direction, distance), transitionDelay: `${delay}ms`, ...style }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
RevealOnScroll.displayName = "RevealOnScroll";
export { RevealOnScroll };
