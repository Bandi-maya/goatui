"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDrag } from "../lib/card-motion";

export interface StickyNoteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  children: React.ReactNode;
  signature?: string;
  pinned?: boolean;
  defaultPinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
}

/** A note you can drag. The pin button loosens it; arrow keys move, Escape returns. */
const StickyNote = React.forwardRef<HTMLDivElement, StickyNoteProps>(
  ({ children, signature, pinned, defaultPinned = true, onPinnedChange, className, style, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPinned);
    const isPinned = pinned ?? inner;
    const drag = useDrag();
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="Draggable card"
        aria-label="Sticky note. Arrow keys move it, Escape returns it."
        tabIndex={0}
        data-pinned={isPinned}
        className={cn(
          "relative w-full max-w-[260px] touch-none select-none rounded-sm bg-warning/25 p-5 pt-8 text-sm leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          drag.held ? "cursor-grabbing shadow-xl" : isPinned ? "cursor-grab shadow-md" : "cursor-grab shadow-lg",
          className
        )}
        style={{ ...style, transform: `translate(${drag.x.toFixed(1)}px, ${drag.y.toFixed(1)}px) rotate(${(drag.rot - (isPinned ? 1.5 : 4)).toFixed(2)}deg)` }}
        {...drag.dragProps}
        {...props}
      >
        <button
          type="button"
          aria-pressed={isPinned}
          aria-label={isPinned ? "Unpin note" : "Pin note"}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            if (pinned === undefined) setInner(!isPinned);
            onPinnedChange?.(!isPinned);
          }}
          className="absolute left-1/2 top-0 grid size-11 -translate-x-1/2 -translate-y-1/4 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <i aria-hidden="true" className={cn("size-3.5 rounded-full bg-destructive shadow transition-transform", isPinned ? "scale-100" : "scale-75 opacity-50")} />
        </button>
        <div>{children}</div>
        {signature ? <span className="mt-3 block text-right text-xs text-muted-foreground">{signature}</span> : null}
      </div>
    );
  }
);
StickyNote.displayName = "StickyNote";

export { StickyNote };
