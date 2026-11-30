"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SnapBottomDrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Snap points as fractions of viewport height, ascending. */
  snapPoints?: number[];
  initialSnap?: number;
  onSnapChange?: (index: number) => void;
  title?: string;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

const SnapBottomDrawer = React.forwardRef<HTMLDivElement, SnapBottomDrawerProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      snapPoints = [0.35, 0.7, 0.95],
      initialSnap = 0,
      onSnapChange,
      title,
      label = "Bottom drawer",
      className,
      children,
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [snap, setSnap] = React.useState(Math.min(initialSnap, snapPoints.length - 1));

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const setSnapPoint = (i: number) => {
      const next = Math.max(0, Math.min(i, snapPoints.length - 1));
      setSnap(next);
      onSnapChange?.(next);
    };

    React.useEffect(() => {
      if (!isOpen) return;
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, open]);

    if (typeof document === "undefined" || !isOpen) return null;
    const heightPct = snapPoints[snap] ?? snapPoints[0];

    return createPortal(
      <div className="fixed inset-0 z-50" role="presentation">
        <div
          data-testid="snap-drawer-backdrop"
          className="absolute inset-0 bg-black/60"
          onClick={() => setOpen(false)}
        />
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? label}
          data-snap={snap}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={(_e, info) => {
            if (info.offset.y > 120 && snap === 0) setOpen(false);
            else if (info.offset.y < -40) setSnapPoint(snap + 1);
            else if (info.offset.y > 40) setSnapPoint(snap - 1);
          }}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn(
            "absolute inset-x-0 bottom-0 flex flex-col rounded-t-2xl border-t border-border bg-background shadow-2xl",
            className,
          )}
          style={{ height: `${Math.round(heightPct * 100)}%` }}
        >
          <button
            type="button"
            aria-label="Drag to resize"
            className="mx-auto mt-2 h-1.5 w-10 shrink-0 cursor-grab rounded-full bg-muted-foreground/30"
            onClick={() => setSnapPoint((snap + 1) % snapPoints.length)}
          />
          {title ? (
            <div className="border-b border-border px-4 py-3 text-sm font-semibold text-foreground">{title}</div>
          ) : null}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 text-sm text-foreground">{children}</div>
          <div className="flex items-center justify-center gap-1.5 border-t border-border py-2">
            {snapPoints.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Snap point ${i + 1}`}
                aria-pressed={i === snap}
                onClick={() => setSnapPoint(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === snap ? "w-5 bg-foreground" : "w-1.5 bg-muted-foreground/40",
                )}
              />
            ))}
          </div>
        </motion.div>
      </div>,
      document.body,
    );
  },
);
SnapBottomDrawer.displayName = "SnapBottomDrawer";
export { SnapBottomDrawer };
