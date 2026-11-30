"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const CheckIcon = ({ size = 10 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

export interface GearChecklistGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Item labels. */
  items: readonly string[];
  /** Flat-lay photo above the list. */
  photo?: { src: string; alt: string };
  /** Header title, e.g. "Pack for the weekend". */
  title?: string;
  /** Header subtitle. */
  subtitle?: string;
  /** Controlled packed indexes. */
  packed?: readonly number[];
  /** Uncontrolled initial packed indexes. */
  defaultPacked?: readonly number[];
  /** Called when the packed set changes. */
  onPackedChange?: (packed: number[]) => void;
}

/** Flat-lay photo with a pack checklist. */
const GearChecklistGallery = React.forwardRef<HTMLElement, GearChecklistGalleryProps>(
  ({ items, photo, title, subtitle, packed, defaultPacked = [], onPackedChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<ReadonlySet<number>>(() => new Set(defaultPacked));
    const packedSet = packed !== undefined ? new Set(packed) : inner;

    const toggle = (i: number) => {
      const next = new Set(packedSet);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      if (packed === undefined) setInner(next);
      onPackedChange?.(Array.from(next).sort((a, b) => a - b));
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Gear checklist gallery"}
        {...props}
      >
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            {subtitle ? <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p> : null}
          </div>
          <span
            className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground"
            aria-live="polite"
          >
            {packedSet.size} of {items.length} packed
          </span>
        </div>
        {photo ? (
          <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <img src={photo.src} alt={photo.alt} loading="lazy" className="block aspect-[12/7] w-full object-cover" />
          </figure>
        ) : null}
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {items.map((g, i) => {
            const on = packedSet.has(i);
            return (
              <li key={g}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={on}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    on ? "border-primary/50 bg-primary/5 text-foreground" : "border-border bg-card text-foreground hover:bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                    )}
                  >
                    {on ? <CheckIcon size={10} /> : null}
                  </span>
                  <span className={cn("min-w-0 truncate font-medium", on && "text-muted-foreground line-through")}>{g}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }
);
GearChecklistGallery.displayName = "GearChecklistGallery";

export { GearChecklistGallery };
