"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface MobileBottomSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Sheet heights as percent of the container, smallest first. */
  snapPoints?: number[];
  /** Index of the snap point used when the sheet opens. */
  defaultSnap?: number;
  /** "fixed" covers the viewport. "absolute" fills the nearest positioned parent. */
  position?: "fixed" | "absolute";
  /** Label of the handle button that steps through snap points. */
  handleLabel?: string;
  /** Close when the backdrop is clicked. */
  closeOnBackdrop?: boolean;
}

/**
 * Modal bottom sheet with snap points. The handle is a button: click or press Arrow Up/Down to change height,
 * drag it down to close. Escape closes and focus returns to the element that had it before opening.
 */
const MobileBottomSheet = React.forwardRef<HTMLDivElement, MobileBottomSheetProps>(
  ({ open, onOpenChange, title, snapPoints = [50, 90], defaultSnap = 0, position = "fixed", handleLabel = "Resize sheet", closeOnBackdrop = true, className, children, ...props }, ref) => {
    const [snap, setSnap] = React.useState(Math.min(defaultSnap, snapPoints.length - 1));
    const [drag, setDrag] = React.useState(0);
    const startY = React.useRef<number | null>(null);
    const panel = React.useRef<HTMLDivElement | null>(null);
    const titleId = React.useId();
    React.useImperativeHandle(ref, () => panel.current as HTMLDivElement);
    React.useEffect(() => {
      if (!open) return;
      setSnap(Math.min(defaultSnap, snapPoints.length - 1));
      const prev = document.activeElement as HTMLElement | null;
      panel.current?.focus();
      return () => prev?.focus?.();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);
    if (!open) return null;
    const last = snapPoints.length - 1;
    const step = (d: number) => setSnap((s) => Math.max(0, Math.min(last, s + d)));
    return (
      <div className={cn(position, "inset-0 z-50 flex items-end")} data-mobile-sheet-root>
        <div aria-hidden className="absolute inset-0 bg-foreground/40" data-backdrop onClick={closeOnBackdrop ? () => onOpenChange(false) : undefined} />
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          data-snap={snap}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              onOpenChange(false);
            }
          }}
          style={{ height: `${snapPoints[snap]}%`, transform: drag ? `translateY(${drag}px)` : undefined }}
          className={cn("relative flex w-full flex-col rounded-t-2xl border border-border bg-card text-card-foreground shadow-lg outline-none", drag === 0 && "transition-[height] duration-300 motion-reduce:transition-none", className)}
          {...props}
        >
          <button
            type="button"
            aria-label={handleLabel}
            className="mx-auto mt-2 flex h-6 w-16 touch-none items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setSnap((s) => (s >= last ? 0 : s + 1))}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") { e.preventDefault(); step(1); }
              if (e.key === "ArrowDown") { e.preventDefault(); step(-1); }
            }}
            onPointerDown={(e) => { startY.current = e.clientY; }}
            onPointerMove={(e) => { if (startY.current !== null) setDrag(Math.max(0, e.clientY - startY.current)); }}
            onPointerUp={() => {
              const d = drag;
              startY.current = null;
              setDrag(0);
              if (d > 80) onOpenChange(false);
            }}
          >
            <span aria-hidden className="h-1.5 w-10 rounded-full bg-muted-foreground/40" />
          </button>
          <h2 id={titleId} className="px-5 pb-2 pt-1 text-base font-semibold">{title}</h2>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 text-sm">{children}</div>
        </div>
      </div>
    );
  }
);
MobileBottomSheet.displayName = "MobileBottomSheet";
export { MobileBottomSheet };
