"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon } from "../lib/icons";

/** Where parents and friends watch from. */
export interface SpectatorGalleryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  gallery?: string;
  features?: string[];
  opensAt?: string;
}

export const SpectatorGalleryRow = React.forwardRef<HTMLDivElement, SpectatorGalleryRowProps>(
  function SpectatorGalleryRow(
    {
      className,
      gallery = "The balcony gallery",
      features = ["Underwater viewing window", "Coffee and snack point", "Seating for 120"],
      opensAt = "ten minutes before each lesson block",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <EyeIcon className="h-4 w-4 text-primary" aria-hidden />
          Watching the lesson
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {gallery} opens {opensAt}.
        </p>
        <ul className="mt-2 space-y-1">
          {features.map((feature) => (
            <li key={feature} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {feature}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Saved for lesson day" : "Save this for lesson day"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved ? "Saved. The gallery is up the stairs by reception, lift available." : "Phones stay in pockets on poolside itself."}
        </p>
      </div>
    );
  }
);

export default SpectatorGalleryRow;
