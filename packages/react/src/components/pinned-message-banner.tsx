"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PinnedMessage { id: string; author: string; text: string }
export interface PinnedMessageBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  pins: readonly PinnedMessage[];
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Called with the id when the banner text is pressed, to scroll to the message. */
  onJump?: (id: string) => void;
  onUnpin?: (id: string) => void;
}

/** A banner for pinned messages. It shows one pin at a time with Pinned 1 of 3, a notch bar for the position and a button that moves to the next pin. Pressing the text jumps to the message. */
const PinnedMessageBanner = React.forwardRef<HTMLDivElement, PinnedMessageBannerProps>(({ pins, index, onIndexChange, onJump, onUnpin, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(0), i = Math.min(Math.max(index ?? inner, 0), Math.max(pins.length - 1, 0)), p = pins[i];
  if (!p) return null;
  const next = () => { const n = (i + 1) % pins.length; setInner(n); onIndexChange?.(n); };
  return (
    <div ref={ref} role="region" aria-label="Pinned messages" className={cn("flex items-center gap-2 border-b border-border bg-card py-1 pl-3 pr-1", className)} {...props}>
      <span aria-hidden className="flex h-9 w-1 shrink-0 flex-col gap-0.5">{pins.map((x, k) => <span key={x.id} className={cn("w-1 flex-1 rounded-md", k === i ? "bg-foreground" : "bg-border")} />)}</span>
      <button type="button" onClick={() => onJump?.(p.id)} className={cn("min-h-11 min-w-0 flex-1 rounded-md px-1 text-left", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        <span className="block text-xs font-semibold text-foreground">Pinned {i + 1} of {pins.length}, {p.author}</span>
        <span className="block truncate text-sm text-muted-foreground">{p.text}</span>
      </button>
      {pins.length > 1 && <button type="button" aria-label="Next pinned message" onClick={next} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7.5 4l6 6-6 6" /></svg></button>}
      {onUnpin && <button type="button" aria-label="Unpin message" onClick={() => onUnpin(p.id)} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
    </div>
  );
});
PinnedMessageBanner.displayName = "PinnedMessageBanner";

export { PinnedMessageBanner };
