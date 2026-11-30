"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Sticker { id: string; name: string; symbol: string; owned: boolean; /** Pages 1 to n. */ page?: number }
export interface StickerBookProps extends React.HTMLAttributes<HTMLDivElement> {
  stickers: readonly Sticker[];
  onStickerSelect?: (id: string) => void;
}

/** A sticker collection. Owned stickers show, missing ones are dashed slots with a number. A count says how many you have. */
const StickerBook = React.forwardRef<HTMLDivElement, StickerBookProps>(({ stickers, onStickerSelect, className, ...props }, ref) => {
  const n = stickers.filter((s) => s.owned).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="mb-2 text-sm font-semibold tabular-nums text-foreground">{n} of {stickers.length} stickers{n === stickers.length ? ". Book complete!" : ""}</p>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5">{stickers.map((s, i) => (
        <li key={s.id}><button type="button" disabled={!s.owned} aria-label={s.owned ? s.name : `Missing sticker ${i + 1}`} onClick={() => onStickerSelect?.(s.id)} className={cn("flex aspect-square w-full items-center justify-center rounded-md border-2 text-3xl transition-transform hover:rotate-3 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none", s.owned ? "border-foreground bg-background" : "border-dashed border-border bg-muted/40 text-base tabular-nums text-muted-foreground")}><span aria-hidden>{s.owned ? s.symbol : i + 1}</span></button></li>))}</ul>
    </div>
  );
});
StickerBook.displayName = "StickerBook";

export { StickerBook };
