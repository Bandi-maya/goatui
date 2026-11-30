"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SnapGalleryCard {
  title: string;
  text: string;
}

export interface SnapGalleryProps extends React.ComponentPropsWithoutRef<"div"> {
  cards?: SnapGalleryCard[];
}

/** Horizontal scroll-snap cards. */
const SnapGallery = React.forwardRef<HTMLDivElement, SnapGalleryProps>(
  (
    {
      cards = ["One", "Two", "Three", "Four"].map((t, i) => ({ title: t, text: `Card ${i + 1} of 4 — swipe or scroll sideways.` })),
      className,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn("flex w-full snap-x snap-mandatory gap-3 overflow-x-auto rounded-md border border-border bg-card p-3 shadow-sm", className)}
      {...props}
    >
      {cards.map((c) => (
        <div key={c.title} className="w-4/5 shrink-0 snap-center rounded-md border border-border bg-muted/60 p-5 sm:w-2/5">
          <p className="text-sm font-semibold text-foreground">{c.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">{c.text}</p>
        </div>
      ))}
    </div>
  )
);
SnapGallery.displayName = "SnapGallery";

export { SnapGallery };
