"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollProgressRailProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Section ids tracked by the dots, in page order. */
  sections: { id: string; label: string }[];
  /** Side the rail sits on. */
  side?: "left" | "right";
}

/** A fixed rail with a progress line and one dot per section; dots track and steer scroll position. */
const ScrollProgressRail = React.forwardRef<HTMLDivElement, ScrollProgressRailProps>(
  ({ sections, side = "right", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const [active, setActive] = React.useState(0);

    React.useEffect(() => {
      const onScroll = () => {
        const mid = window.scrollY + window.innerHeight / 2;
        let current = 0;
        sections.forEach((s, i) => {
          const el = document.getElementById(s.id);
          if (el && el.offsetTop <= mid) current = i;
        });
        setActive(current);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, [sections]);

    const go = (id: string) => {
      const el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };

    return (
      <nav
        ref={ref}
        aria-label="Section progress"
        className={cn(
          "fixed top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3",
          side === "right" ? "right-4" : "left-4",
          className
        )}
        {...props}
      >
        <div aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-border">
          <motion.div className="absolute inset-x-0 top-0 origin-top bg-foreground" style={{ scaleY: scrollYProgress, height: "100%" }} />
        </div>
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={s.label}
            aria-current={i === active}
            onClick={() => go(s.id)}
            className={cn(
              "h-2.5 w-2.5 rounded-full border border-foreground/40 transition-colors",
              i === active ? "bg-foreground" : "bg-transparent hover:bg-foreground/30"
            )}
          />
        ))}
      </nav>
    );
  }
);
ScrollProgressRail.displayName = "ScrollProgressRail";

export { ScrollProgressRail };
