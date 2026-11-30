"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LotPhoto { id: string; alt: string; src?: string }

export interface LotPhotoStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  photos: readonly LotPhoto[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const Chev = ({ dir }: { dir: "l" | "r" }) => <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={dir === "l" ? "M12.5 4.5L7 10l5.5 5.5" : "M7.5 4.5L13 10l-5.5 5.5"} /></svg>;

/** A lot photo viewer: one large photo with a numbered caption and a strip of thumbnails below. The chosen thumbnail has a heavy border and the text Photo 2 of 5. Chevron buttons and arrow keys step through. Photos without a src show a numbered block. */
const LotPhotoStrip = React.forwardRef<HTMLDivElement, LotPhotoStripProps>(({ photos, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultIndex), i = Math.max(0, Math.min(photos.length - 1, index ?? inner));
  const go = (n: number) => { const c = Math.max(0, Math.min(photos.length - 1, n)); setInner(c); onIndexChange?.(c); };
  const cur = photos[i];
  return (
    <div ref={ref} onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }} className={cn("w-full max-w-md rounded-md border border-border bg-card p-2", className)} {...props}>
      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-md bg-muted">
        {cur?.src ? <img src={cur.src} alt={cur.alt} className="h-full w-full object-cover" /> : <span role="img" aria-label={cur?.alt} className="text-3xl font-semibold text-muted-foreground">{i + 1}</span>}
        <button type="button" aria-label="Previous photo" disabled={i === 0} onClick={() => go(i - 1)} className={cn("absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border-2 border-foreground bg-card text-foreground disabled:opacity-40", focus)}><Chev dir="l" /></button>
        <button type="button" aria-label="Next photo" disabled={i === photos.length - 1} onClick={() => go(i + 1)} className={cn("absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border-2 border-foreground bg-card text-foreground disabled:opacity-40", focus)}><Chev dir="r" /></button>
      </div>
      <p className="mt-1 text-xs text-muted-foreground" aria-live="polite">Photo {i + 1} of {photos.length}: {cur?.alt}</p>
      <div className="mt-1 flex gap-1.5 overflow-x-auto pb-1">
        {photos.map((p, k) => <button key={p.id} type="button" aria-label={`Show photo ${k + 1}`} aria-current={k === i} onClick={() => go(k)} className={cn("flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-xs font-semibold text-muted-foreground", k === i ? "border-[3px] border-foreground" : "border border-border", focus)}>{p.src ? <img src={p.src} alt="" className="h-full w-full object-cover" /> : k + 1}</button>)}
      </div>
    </div>
  );
});
LotPhotoStrip.displayName = "LotPhotoStrip";

export { LotPhotoStrip };
