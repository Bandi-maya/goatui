"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ViewerProfile {
  id: string;
  name: string;
  kids?: boolean;
  /** Accent token class for the avatar, e.g. "bg-primary". */
  colorClassName?: string;
}

export interface ProfilePickerGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  "aria-label": string;
  title?: string;
  profiles: ViewerProfile[];
  onSelect?: (id: string) => void;
}

const ACCENTS = ["bg-primary", "bg-success", "bg-warning", "bg-destructive"];

/** Profile picker: avatar grid of household profiles. */
const ProfilePickerGrid = React.forwardRef<HTMLElement, ProfilePickerGridProps>(
  ({ className, "aria-label": ariaLabel, title = "Who's watching?", profiles, onSelect, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <h2 className="text-center text-xl font-semibold tracking-tight text-foreground">{title}</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-4">
          {profiles.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onSelect?.(p.id)}
                className="group flex w-20 flex-col items-center gap-2 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-24"
              >
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex size-16 items-center justify-center rounded-2xl text-xl font-bold text-primary-foreground transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:size-20",
                    p.colorClassName ?? ACCENTS[i % ACCENTS.length]
                  )}
                >
                  {p.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-full truncate text-sm text-muted-foreground">
                  {p.name}
                  {p.kids && <span className="ml-1 rounded-md bg-muted px-1 text-[10px] font-medium uppercase tracking-wide">Kids</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
);
ProfilePickerGrid.displayName = "ProfilePickerGrid";

export { ProfilePickerGrid };
