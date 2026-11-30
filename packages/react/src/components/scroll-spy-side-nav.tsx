"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpySection {
  /** Element id to watch and scroll to. */
  id: string;
  label: string;
}

export interface ScrollSpySideNavProps extends React.HTMLAttributes<HTMLElement> {
  /** Sections tracked by the nav. */
  sections: SpySection[];
}

/** A side nav that highlights the section in view and smooth-scrolls on click. */
const ScrollSpySideNav = React.forwardRef<HTMLElement, ScrollSpySideNavProps>(
  ({ sections, className, ...props }, ref) => {
    const [active, setActive] = React.useState(sections[0]?.id ?? "");

    React.useEffect(() => {
      if (typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) io.observe(el);
      });
      return () => io.disconnect();
    }, [sections]);

    const jump = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      setActive(id);
      if (typeof el.scrollIntoView === "function") {
        try {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch {
          /* older browsers */
        }
      }
    };

    return (
      <nav ref={ref} aria-label="Sections" className={cn("w-44", className)} {...props}>
        <ul className="space-y-1 border-l border-border">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                aria-current={active === s.id ? "location" : undefined}
                onClick={() => jump(s.id)}
                className={cn(
                  "-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition-colors",
                  active === s.id
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
);
ScrollSpySideNav.displayName = "ScrollSpySideNav";

export { ScrollSpySideNav };
