"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface FlipRevealCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  front: React.ReactNode;
  back: React.ReactNode;
  /** Controlled flipped state. */
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
  /** Flip on hover as well as click. */
  flipOnHover?: boolean;
}

/** Card that flips to show a second face. A button toggles it, so keyboard users can flip it. */
const FlipRevealCard = React.forwardRef<HTMLDivElement, FlipRevealCardProps>(
  ({ front, back, flipped, defaultFlipped = false, onFlippedChange, flipOnHover = false, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultFlipped);
    const on = flipped ?? inner;
    const set = (v: boolean) => {
      if (flipped === undefined) setInner(v);
      onFlippedChange?.(v);
    };
    return (
      <div
        ref={ref}
        className={cn("relative h-48 w-64 [perspective:900px]", className)}
        onPointerEnter={flipOnHover ? () => set(true) : undefined}
        onPointerLeave={flipOnHover ? () => set(false) : undefined}
        {...props}
      >
        <button
          type="button"
          aria-pressed={on}
          onClick={() => set(!on)}
          className="relative h-full w-full rounded-xl text-left transition-transform duration-500 [transform-style:preserve-3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
          style={{ transform: on ? "rotateY(180deg)" : "none" }}
        >
          <span data-face="front" aria-hidden={on} className="absolute inset-0 overflow-hidden rounded-xl border border-border bg-card p-4 text-card-foreground [backface-visibility:hidden]">
            {front}
          </span>
          <span data-face="back" aria-hidden={!on} className="absolute inset-0 overflow-hidden rounded-xl border border-border bg-secondary p-4 text-secondary-foreground [backface-visibility:hidden]" style={{ transform: "rotateY(180deg)" }}>
            {back}
          </span>
        </button>
      </div>
    );
  }
);
FlipRevealCard.displayName = "FlipRevealCard";
export { FlipRevealCard };
