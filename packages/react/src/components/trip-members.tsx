"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TripMember {
  id: string;
  name: string;
  /** e.g. "Organizer" or "Viewer". */
  role?: string;
}

export interface TripMembersProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  "aria-label": string;
  title?: string;
  members: TripMember[];
  /** Extra people shown as "+3". */
  overflow?: number;
  onSelect?: (id: string) => void;
}

/** Shared trip members: overlapping avatar stack with roles. */
const TripMembers = React.forwardRef<HTMLElement, TripMembersProps>(
  ({ className, "aria-label": ariaLabel, title, members, overflow = 0, onSelect, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
        {title && <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
        <ul className={cn("flex items-center", title && "mt-3")}>
          {members.map((m) => {
            const initials = m.name
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]!.toUpperCase())
              .join("");
            const chip = (
              <span className="flex items-center gap-2">
                <span aria-hidden className="inline-flex size-9 items-center justify-center rounded-full border-2 border-background bg-primary/10 text-xs font-semibold text-primary">
                  {initials}
                </span>
                <span className="hidden min-w-0 sm:block">
                  <span className="block truncate text-sm font-medium text-foreground">{m.name}</span>
                  {m.role && <span className="block truncate text-xs text-muted-foreground">{m.role}</span>}
                </span>
              </span>
            );
            return (
              <li key={m.id} className="-ml-2 first:ml-0">
                {onSelect ? (
                  <button
                    type="button"
                    onClick={() => onSelect(m.id)}
                    aria-label={`${m.name}${m.role ? `, ${m.role}` : ""}`}
                    className="rounded-full p-1 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {chip}
                  </button>
                ) : (
                  <span className="block p-1" aria-label={`${m.name}${m.role ? `, ${m.role}` : ""}`}>
                    {chip}
                  </span>
                )}
              </li>
            );
          })}
          {overflow > 0 && (
            <li className="-ml-2">
              <span className="inline-flex size-9 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-semibold text-muted-foreground">
                +{overflow}
              </span>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
);
TripMembers.displayName = "TripMembers";

export { TripMembers };
