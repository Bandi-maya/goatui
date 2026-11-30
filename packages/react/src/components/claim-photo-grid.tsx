"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing } from "../lib/ins-utils";

export interface ClaimPhoto {
  id: string;
  src: string;
  name: string;
}

export interface ClaimPhotoGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  photos: readonly ClaimPhoto[];
  /** Called with the chosen files. The parent uploads them and updates photos. */
  onAdd?: (files: File[]) => void;
  onRemove?: (id: string) => void;
  max?: number;
}

/** Photo tiles for a claim and an add button that opens the file picker. Photos are controlled by the parent. */
const ClaimPhotoGrid = React.forwardRef<HTMLDivElement, ClaimPhotoGridProps>(({ photos, onAdd, onRemove, max = 6, className, ...props }, ref) => {
  const input = React.useRef<HTMLInputElement>(null);
  const full = photos.length >= max;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex justify-between text-sm"><strong>Photos</strong><span className="tabular-nums text-muted-foreground">{photos.length} of {max}</span></div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {photos.map((p) => (
          <li key={p.id} className="relative aspect-square overflow-hidden rounded-xl border border-border bg-secondary">
            <img src={p.src} alt={p.name} className="size-full object-cover" />
            {onRemove ? <button type="button" aria-label={`Remove ${p.name}`} onClick={() => onRemove(p.id)} className={cn("absolute right-0 top-0 grid size-11 place-items-center text-foreground", focusRing)}><span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-background/80">×</span></button> : null}
          </li>
        ))}
        {!full ? (
          <li>
            <button type="button" onClick={() => input.current?.click()} className={cn("grid aspect-square w-full place-items-center rounded-xl border border-dashed border-border text-sm font-semibold text-muted-foreground transition-transform active:scale-[0.96]", focusRing)}>Add photo</button>
          </li>
        ) : null}
      </ul>
      <input ref={input} type="file" accept="image/*" multiple hidden aria-label="Choose photos" data-testid="photo-input" onChange={(e) => { const f = Array.from(e.target.files ?? []).slice(0, max - photos.length); if (f.length) onAdd?.(f); e.target.value = ""; }} />
    </div>
  );
});
ClaimPhotoGrid.displayName = "ClaimPhotoGrid";

export { ClaimPhotoGrid };
