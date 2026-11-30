"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useFlip } from "../lib/card-motion";

export interface PostcardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  caption: string;
  message: React.ReactNode;
  signature?: string;
  stamp?: string;
  postmark?: string;
  /** Address lines, one per entry. */
  address: readonly string[];
  flipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

/** A postcard with a scene side and a handwritten side. */
const Postcard = React.forwardRef<HTMLDivElement, PostcardProps>(
  ({ caption, message, signature, stamp, postmark, address, flipped, onFlippedChange, className, ...props }, ref) => {
    const flip = useFlip(flipped, onFlippedChange);
    const face = "rounded-lg border border-border [backface-visibility:hidden] overflow-hidden";
    return (
      <div ref={ref} className={cn("flex w-full max-w-[380px] flex-col items-center gap-4", className)} {...props}>
        <div className="relative h-[220px] w-full rounded-lg shadow-lg">
          <div className="relative size-full [transform-style:preserve-3d]" style={{ transform: `rotateY(${flip.ry.toFixed(2)}deg)` }}>
            <div className={cn(face, "absolute inset-0 flex items-end bg-primary/20 p-4")} inert={flip.flipped || undefined}>
              <span className="rounded bg-card px-2 py-1 text-xs font-semibold text-card-foreground">{caption}</span>
            </div>
            <div className={cn(face, "absolute inset-0 grid grid-cols-[1.3fr_1fr] gap-3 bg-card p-4 text-card-foreground [transform:rotateY(180deg)]")} inert={!flip.flipped || undefined}>
              <div className="border-r border-border pr-3 text-sm italic leading-relaxed">
                <p>{message}</p>
                {signature ? <span className="mt-2 block not-italic text-muted-foreground">{signature}</span> : null}
              </div>
              <div className="flex flex-col items-end gap-2 text-xs">
                {stamp ? <span className="rounded border border-dashed border-border px-2 py-1 font-semibold">{stamp}</span> : null}
                {postmark ? <span aria-hidden="true" className="text-[10px] uppercase leading-tight text-muted-foreground">{postmark}</span> : null}
                <address className="mt-auto text-right not-italic leading-snug">
                  {address.map((l) => (
                    <React.Fragment key={l}>{l}<br /></React.Fragment>
                  ))}
                </address>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={flip.toggle}
          aria-pressed={flip.flipped}
          className="min-h-11 rounded-full border border-border px-5 text-sm font-semibold transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {flip.flipped ? "See the view" : "Read the note"}
        </button>
      </div>
    );
  }
);
Postcard.displayName = "Postcard";

export { Postcard };
