"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SwipeCard {
  id: string;
  content: React.ReactNode;
}

export type SwipeDirection = "left" | "right";

export interface SwipeCardStackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  cards: SwipeCard[];
  /** Called when the top card leaves. */
  onSwipe?: (card: SwipeCard, direction: SwipeDirection) => void;
  /** Called when the last card has been swiped. */
  onEmpty?: () => void;
  /** Drag distance in px that counts as a swipe. */
  threshold?: number;
  leftLabel?: string;
  rightLabel?: string;
  emptyLabel?: React.ReactNode;
}

/** Tinder-style stack. Drag the top card, or use the two buttons or the Left and Right arrow keys. */
const SwipeCardStack = React.forwardRef<HTMLDivElement, SwipeCardStackProps>(
  ({ cards, onSwipe, onEmpty, threshold = 100, leftLabel = "Skip", rightLabel = "Like", emptyLabel = "No more cards", className, ...props }, ref) => {
    const [gone, setGone] = React.useState(0);
    const [dx, setDx] = React.useState(0);
    const start = React.useRef<number | null>(null);
    const left = cards.slice(gone);
    const top = left[0];
    const swipe = (dir: SwipeDirection) => {
      if (!top) return;
      onSwipe?.(top, dir);
      setGone((g) => g + 1);
      setDx(0);
      if (left.length === 1) onEmpty?.();
    };
    return (
      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-roledescription="card stack"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); swipe("left"); }
          if (e.key === "ArrowRight") { e.preventDefault(); swipe("right"); }
        }}
        className={cn("grid gap-4 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        {...props}
      >
        <div className="relative mx-auto h-64 w-full max-w-xs" aria-live="polite">
          {top ? null : <p className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">{emptyLabel}</p>}
          {left.slice(0, 3).reverse().map((c, ri, arr) => {
            const depth = arr.length - 1 - ri;
            const isTop = depth === 0;
            return (
              <div
                key={c.id}
                data-depth={depth}
                aria-hidden={!isTop}
                onPointerDown={isTop ? (e) => { start.current = e.clientX; } : undefined}
                onPointerMove={isTop ? (e) => { if (start.current !== null) setDx(e.clientX - start.current); } : undefined}
                onPointerUp={isTop ? () => { const d = dx; start.current = null; if (Math.abs(d) >= threshold) swipe(d > 0 ? "right" : "left"); else setDx(0); } : undefined}
                onPointerCancel={isTop ? () => { start.current = null; setDx(0); } : undefined}
                style={{ transform: isTop ? `translateX(${dx}px) rotate(${dx / 12}deg)` : `translateY(${depth * 10}px) scale(${1 - depth * 0.05})`, zIndex: 10 - depth }}
                className={cn("absolute inset-0 touch-pan-y select-none rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm", start.current === null && "transition-transform duration-200 motion-reduce:transition-none")}
              >
                {c.content}
              </div>
            );
          })}
        </div>
        <div className="flex justify-center gap-3">
          <button type="button" disabled={!top} onClick={() => swipe("left")} className="rounded-full border border-border px-5 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">{leftLabel}</button>
          <button type="button" disabled={!top} onClick={() => swipe("right")} className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">{rightLabel}</button>
        </div>
      </div>
    );
  }
);
SwipeCardStack.displayName = "SwipeCardStack";
export { SwipeCardStack };
