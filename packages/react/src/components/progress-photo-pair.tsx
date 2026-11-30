"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProgressPhoto { src?: string; alt?: string; date: string; /** Weight or note shown under the date. */ caption?: string }

export interface ProgressPhotoPairProps extends React.HTMLAttributes<HTMLElement> {
  before: ProgressPhoto;
  after: ProgressPhoto;
  /** Change text between the two, for example 4 weeks, minus 3.2 kg. */
  delta?: string;
  onSwap?: () => void;
}

const Tile = ({ photo, word }: { photo: ProgressPhoto; word: string }) => (
  <figure className="min-w-0 flex-1">
    <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-border bg-muted">
      {photo.src ? <img src={photo.src} alt={photo.alt ?? `${word} photo`} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-muted-foreground">No photo</div>}
      <span className="absolute left-1.5 top-1.5 rounded-md bg-foreground px-1.5 py-0.5 text-xs font-semibold text-background">{word}</span>
    </div>
    <figcaption className="mt-1 text-xs text-foreground"><span className="font-semibold">{photo.date}</span>{photo.caption && <span className="block text-muted-foreground">{photo.caption}</span>}</figcaption>
  </figure>
);

/** Two progress photos side by side with Before and After labels, a date under each and a change line between them. Photos are optional, a tile without one says so. */
const ProgressPhotoPair = React.forwardRef<HTMLElement, ProgressPhotoPairProps>(({ before, after, delta, onSwap, className, ...props }, ref) => (
  <section ref={ref} aria-label="Progress photos" className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex gap-3"><Tile photo={before} word="Before" /><Tile photo={after} word="After" /></div>
    {(delta || onSwap) && <div className="mt-2 flex items-center gap-2"><p className="flex-1 text-sm font-semibold text-foreground">{delta}</p>{onSwap && <button type="button" onClick={onSwap} className="min-h-9 rounded-md border border-border px-2.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Swap order</button>}</div>}
  </section>
));
ProgressPhotoPair.displayName = "ProgressPhotoPair";

export { ProgressPhotoPair };
