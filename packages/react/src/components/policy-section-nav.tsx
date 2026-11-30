"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PolicySection {
  id: string;
  title: string;
}

export interface PolicySectionNavProps {
  sections: readonly PolicySection[];
  /** Id of the section currently in view. Without it the nav tracks clicks. */
  active?: string;
  onNavigate?: (id: string) => void;
  className?: string;
}

/** In-page nav for a long policy. Links point at section ids, mark the current one and scroll smoothly unless motion is reduced. */
function PolicySectionNav({ sections, active, onNavigate, className }: PolicySectionNavProps) {
  const [inner, setInner] = React.useState(sections[0]?.id);
  const cur = active ?? inner;
  return (
    <nav aria-label="Policy sections" className={className}>
      <ol className="space-y-0.5 border-l border-border">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={s.id === cur ? "location" : undefined}
              onClick={(e) => {
                const el = document.getElementById(s.id);
                if (el) { e.preventDefault(); el.scrollIntoView?.({ behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); history.replaceState?.(null, "", `#${s.id}`); }
                if (active === undefined) setInner(s.id);
                onNavigate?.(s.id);
              }}
              className={cn("-ml-px flex min-h-11 items-center border-l-2 px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", s.id === cur ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}
            >
              <span className="mr-2 tabular-nums">{i + 1}.</span>{s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export { PolicySectionNav };
