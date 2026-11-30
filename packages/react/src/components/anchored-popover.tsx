"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnchoredPopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  /** Flip to the opposite side when the preferred side would overflow the viewport. */
  flip?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  label?: string;
  className?: string;
}

const OFFSET = 10;

const AnchoredPopover = React.forwardRef<HTMLDivElement, AnchoredPopoverProps>(
  (
    { trigger, children, side = "bottom", flip = true, open, defaultOpen = false, onOpenChange, label = "Popover", className },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [flipped, setFlipped] = React.useState(false);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const panelRef = React.useRef<HTMLDivElement>(null);

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };

    React.useEffect(() => {
      if (!isOpen) return;
      const onDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("keydown", onKey);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, open]);

    React.useLayoutEffect(() => {
      if (!isOpen || !flip || !panelRef.current || typeof window === "undefined") return;
      const rect = panelRef.current.getBoundingClientRect();
      // jsdom returns all-zero rects; only flip on real overflow measurements.
      const overflows =
        (side === "bottom" && rect.height > 0 && rect.bottom > window.innerHeight) ||
        (side === "top" && rect.height > 0 && rect.top < 0) ||
        (side === "right" && rect.width > 0 && rect.right > window.innerWidth) ||
        (side === "left" && rect.width > 0 && rect.left < 0);
      setFlipped(overflows);
    }, [isOpen, flip, side]);

    const effSide = flipped
      ? ({ top: "bottom", bottom: "top", left: "right", right: "left" } as const)[side]
      : side;

    const pos: Record<string, string> = {
      bottom: "left-1/2 top-full -translate-x-1/2",
      top: "left-1/2 bottom-full -translate-x-1/2",
      right: "left-full top-1/2 -translate-y-1/2",
      left: "right-full top-1/2 -translate-y-1/2",
    };
    const gap: Record<string, React.CSSProperties> = {
      bottom: { marginTop: OFFSET },
      top: { marginBottom: OFFSET },
      right: { marginLeft: OFFSET },
      left: { marginRight: OFFSET },
    };
    const arrowPos: Record<string, string> = {
      bottom: "-top-1 left-1/2 -translate-x-1/2",
      top: "-bottom-1 left-1/2 -translate-x-1/2",
      right: "-left-1 top-1/2 -translate-y-1/2",
      left: "-right-1 top-1/2 -translate-y-1/2",
    };

    return (
      <div ref={rootRef} className="relative inline-block">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => setOpen(!isOpen)}
          className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:bg-accent"
        >
          {trigger}
        </button>
        {isOpen ? (
          <div
            ref={(node) => {
              panelRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) ref.current = node;
            }}
            role="dialog"
            aria-label={label}
            data-side={effSide}
            style={gap[effSide]}
            className={cn(
              "absolute z-50 w-64 rounded-lg border border-border bg-popover p-3 text-sm text-popover-foreground shadow-xl",
              pos[effSide],
              className,
            )}
          >
            <span
              aria-hidden
              className={cn("absolute h-2 w-2 rotate-45 border border-border bg-popover", arrowPos[effSide])}
            />
            {children}
          </div>
        ) : null}
      </div>
    );
  },
);
AnchoredPopover.displayName = "AnchoredPopover";
export { AnchoredPopover };
