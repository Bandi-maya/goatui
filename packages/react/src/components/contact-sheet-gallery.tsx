"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const CheckIcon = ({ size = 11 }: { size?: number }) => (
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

export interface ContactFrame {
  src: string;
  title: string;
  /** Frame label on the corner chip, e.g. "01A". */
  label: string;
}

export interface ContactSheetGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Frames on the roll. */
  frames: readonly ContactFrame[];
  /** Header title, e.g. "Roll 12 · Portra 400". */
  title?: string;
  /** Header subtitle; defaults to "<n> frames · click a frame to mark a pick". */
  subtitle?: string;
  /** Controlled picked frame indexes. */
  picks?: readonly number[];
  /** Uncontrolled initial picked frame indexes. */
  defaultPicks?: readonly number[];
  /** Called when the picks change. */
  onPicksChange?: (picks: number[]) => void;
}

/** Film roll frames; click to mark picks. */
const ContactSheetGallery = React.forwardRef<HTMLElement, ContactSheetGalleryProps>(
  ({ frames, title, subtitle, picks, defaultPicks = [], onPicksChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<ReadonlySet<number>>(() => new Set(defaultPicks));
    const picked = picks !== undefined ? new Set(picks) : inner;

    const apply = (next: Set<number>) => {
      if (picks === undefined) setInner(next);
      onPicksChange?.(Array.from(next).sort((a, b) => a - b));
    };
    const toggle = (i: number) => {
      const next = new Set(picked);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      apply(next);
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Contact sheet gallery"}
        {...props}
      >
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {subtitle ?? `${frames.length} frames · click a frame to mark a pick`}
            </p>
          </div>
          <span
            className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground"
            aria-live="polite"
          >
            {picked.size} picked
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {frames.map((f, i) => {
            const isPicked = picked.has(i);
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={isPicked}
                aria-label={`Frame ${f.label}, ${f.title}${isPicked ? ", picked" : ""}`}
                className={cn(
                  "group relative overflow-hidden rounded-md border bg-card text-left transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isPicked ? "border-primary ring-2 ring-primary/60" : "border-border hover:shadow-md"
                )}
              >
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <img
                    src={f.src}
                    alt={f.title}
                    loading="lazy"
                    className={cn(
                      "h-full w-full object-cover transition duration-300",
                      isPicked ? "scale-[1.03]" : "group-hover:scale-[1.02]"
                    )}
                  />
                  <span className="absolute left-1 top-1 rounded bg-background/85 px-1 py-px font-mono text-[9px] font-semibold text-foreground">
                    {f.label}
                  </span>
                  {isPicked ? (
                    <span
                      className="absolute right-1 top-1 flex items-center justify-center rounded-full bg-primary text-primary-foreground"
                      style={{ height: 18, width: 18 }}
                    >
                      <CheckIcon size={11} />
                    </span>
                  ) : null}
                </span>
                <span className="block truncate px-1.5 py-1 text-[10px] font-medium text-muted-foreground">{f.title}</span>
              </button>
            );
          })}
        </div>
        {picked.size > 0 ? (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => apply(new Set())}
              className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Clear picks
            </button>
          </div>
        ) : null}
      </section>
    );
  }
);
ContactSheetGallery.displayName = "ContactSheetGallery";

export { ContactSheetGallery };
