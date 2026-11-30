"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StackSection {
  /** Section title. */
  title: string;
  /** Section body. */
  body?: string;
}

export interface StickyStackSectionsProps extends React.HTMLAttributes<HTMLElement> {
  /** Sections; each pins a little lower than the last as you scroll. */
  sections: readonly StackSection[];
  /** Base top offset in px. */
  baseTop?: number;
  /** Extra top offset per section in px. */
  step?: number;
}

/** Content sections pin in a stack as you scroll, each a little lower than the last. */
const StickyStackSections = React.forwardRef<HTMLElement, StickyStackSectionsProps>(
  ({ sections, baseTop = 12, step = 14, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="stacked sections"
        aria-label={props["aria-label"] ?? "Stacked sections"}
        {...props}
      >
        {sections.map((s, i) => (
          <div
            key={s.title}
            className="sticky mb-3 rounded-md border border-border bg-card p-4 shadow-sm"
            style={{ top: baseTop + i * step }}
          >
            <p className="text-sm font-bold text-foreground">
              {i + 1}. {s.title}
            </p>
            {s.body ? <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.body}</p> : null}
          </div>
        ))}
        <div className="h-24" aria-hidden />
      </section>
    );
  }
);
StickyStackSections.displayName = "StickyStackSections";

export { StickyStackSections };
