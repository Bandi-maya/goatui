"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface BookCoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  author: string;
  quote?: string;
  chapterLabel?: string;
  excerpt: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A book whose cover swings open on hover, focus or press. */
const BookCover = React.forwardRef<HTMLDivElement, BookCoverProps>(
  ({ title, author, quote, chapterLabel = "Chapter One", excerpt, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const p = useSpring(isOpen ? 1 : 0, { stiffness: 150, damping: 16 });
    const set = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`${title}, ${author}. ${isOpen ? "Close" : "Open"} book`}
        className={cn("relative aspect-[3/4] w-full max-w-[240px] cursor-pointer [perspective:1100px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
        onPointerEnter={(e) => e.pointerType !== "touch" && set(true)}
        onPointerLeave={(e) => e.pointerType !== "touch" && set(false)}
        onClick={() => set(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            set(!isOpen);
          }
        }}
        {...props}
      >
        <div className="absolute inset-0 rounded-r-lg border border-border bg-card p-5 text-card-foreground shadow-md">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{chapterLabel}</p>
          <span className="mt-2 block text-xs leading-relaxed">{excerpt}</span>
        </div>
        <div
          className="absolute inset-0 flex origin-left flex-col justify-between rounded-r-lg bg-primary p-5 text-primary-foreground shadow-xl [backface-visibility:hidden]"
          style={{ transform: `rotateY(${(-132 * p).toFixed(2)}deg)` }}
        >
          <span className="text-xs font-semibold tracking-wider">{author}</span>
          <h3 className="text-3xl font-extrabold leading-tight">{title}</h3>
          {quote ? <span className="text-[11px] opacity-80">{quote}</span> : <span />}
        </div>
      </div>
    );
  }
);
BookCover.displayName = "BookCover";

export { BookCover };
