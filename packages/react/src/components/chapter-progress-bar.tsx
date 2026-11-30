"use client";

import * as React from "react";
import { motion, useScroll } from "framer-motion";
import { cn } from "../lib/utils";

export interface ChapterProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Chapters in page order; each names a section id. */
  chapters: { id: string; label: string }[];
}

/** A top bar of chapter names; a fill sweeps with page progress and the active chapter is marked. */
const ChapterProgressBar = React.forwardRef<HTMLDivElement, ChapterProgressBarProps>(
  ({ chapters, className, ...props }, ref) => {
    const { scrollYProgress } = useScroll();
    const [active, setActive] = React.useState(0);

    React.useEffect(() => {
      const onScroll = () => {
        const mid = window.scrollY + window.innerHeight / 3;
        let current = 0;
        chapters.forEach((c, i) => {
          const el = document.getElementById(c.id);
          if (el && el.offsetTop <= mid) current = i;
        });
        setActive(current);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, [chapters]);

    const go = (id: string) => {
      const el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth" });
    };

    return (
      <nav ref={ref} aria-label="Chapters" className={cn("sticky top-0 z-40 bg-background/90 backdrop-blur", className)} {...props}>
        <div className="flex items-center gap-1 overflow-x-auto px-4 py-2">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              aria-current={i === active}
              onClick={() => go(c.id)}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1 text-xs transition-colors",
                i === active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div aria-hidden="true" className="h-0.5 w-full bg-border">
          <motion.div className="h-full origin-left bg-primary" style={{ scaleX: scrollYProgress }} />
        </div>
      </nav>
    );
  }
);
ChapterProgressBar.displayName = "ChapterProgressBar";

export { ChapterProgressBar };
