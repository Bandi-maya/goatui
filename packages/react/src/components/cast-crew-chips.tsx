"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CastMember {
  id: string;
  name: string;
  /** Character for cast, job for crew. */
  role?: string;
}

export interface CastCrewChipsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  "aria-label": string;
  title?: string;
  members: CastMember[];
  onSelect?: (id: string) => void;
}

/** Cast and crew chips: initials chip with name and role under it. */
const CastCrewChips = React.forwardRef<HTMLElement, CastCrewChipsProps>(
  ({ className, "aria-label": ariaLabel, title = "Cast & crew", members, onSelect, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {members.map((m) => {
            const initials = m.name
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]!.toUpperCase())
              .join("");
            const inner = (
              <>
                <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">{m.name}</span>
                  {m.role && <span className="block truncate text-xs text-muted-foreground">{m.role}</span>}
                </span>
              </>
            );
            const cls =
              "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
            return (
              <li key={m.id}>
                {onSelect ? (
                  <button type="button" onClick={() => onSelect(m.id)} className={cn(cls, "hover:bg-muted")}>
                    {inner}
                  </button>
                ) : (
                  <span className={cls}>{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  )
);
CastCrewChips.displayName = "CastCrewChips";

export { CastCrewChips };
