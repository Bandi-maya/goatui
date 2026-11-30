"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { OvBack, OvX } from "./overlays-shared";

export interface SideSheetLevel {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface StackedSideSheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Controlled navigation stack. */
  stack?: SideSheetLevel[];
  defaultStack?: SideSheetLevel[];
  onStackChange?: (stack: SideSheetLevel[]) => void;
  side?: "left" | "right";
  label?: string;
  className?: string;
}

const StackedSideSheet = React.forwardRef<HTMLDivElement, StackedSideSheetProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      stack,
      defaultStack = [{ id: "root", title: "Menu", content: null }],
      onStackChange,
      side = "right",
      label = "Side sheet",
      className,
    },
    ref,
  ) => {
    const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
    const [innerStack, setInnerStack] = React.useState<SideSheetLevel[]>(defaultStack);
    const isOpen = open ?? innerOpen;
    const levels = stack ?? innerStack;

    const setOpen = (v: boolean) => {
      if (open === undefined) setInnerOpen(v);
      onOpenChange?.(v);
    };
    const setLevels = (next: SideSheetLevel[]) => {
      if (stack === undefined) setInnerStack(next);
      onStackChange?.(next);
    };
    const push = (level: SideSheetLevel) => setLevels([...levels, level]);
    const pop = () => levels.length > 1 && setLevels(levels.slice(0, -1));

    React.useEffect(() => {
      if (!isOpen) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        if (levels.length > 1) pop();
        else setOpen(false);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, levels.length]);

    if (typeof document === "undefined" || !isOpen) return null;
    const top = levels[levels.length - 1];
    const isRight = side === "right";

    return createPortal(
      <div className="fixed inset-0 z-50" role="presentation">
        <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ x: isRight ? 60 : -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={cn(
            "absolute inset-y-0 flex w-full max-w-sm flex-col border-border bg-background shadow-2xl",
            isRight ? "right-0 border-l" : "left-0 border-r",
            className,
          )}
        >
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            {levels.length > 1 ? (
              <button
                type="button"
                aria-label="Back"
                onClick={pop}
                className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <OvBack />
              </button>
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{top?.title}</p>
              <p className="text-[10px] text-muted-foreground">
                Level {levels.length} of {levels.length}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <OvX />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            {levels.map((lv, i) => (
              <div
                key={lv.id}
                data-level={i}
                aria-hidden={i !== levels.length - 1}
                className={cn(
                  "absolute inset-0 overflow-y-auto px-4 py-3 text-sm text-foreground transition-opacity",
                  i === levels.length - 1 ? "opacity-100" : "pointer-events-none opacity-40",
                )}
                style={{ transform: `translateX(${(i - (levels.length - 1)) * (isRight ? -16 : 16)}px)` }}
              >
                {lv.content}
              </div>
            ))}
          </div>
        </motion.div>
      </div>,
      document.body,
    );
  },
);
StackedSideSheet.displayName = "StackedSideSheet";
export { StackedSideSheet };
