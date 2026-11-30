"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";

export interface PeekAction {
  id: string;
  label: string;
  onSelect?: () => void;
}

export interface PressPeekPreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The pressable element content. */
  children: React.ReactNode;
  /** Content shown inside the peek card. */
  preview: React.ReactNode;
  actions: readonly PeekAction[];
  /** Hold time in ms before the peek opens. */
  holdMs?: number;
  /** Called on a short press or click. */
  onPress?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Press and hold opens a peek. Slide onto an action and release to run it.
 * Releasing elsewhere leaves the peek open so a touch user can tap an action.
 * Keyboard: the context-menu key or Shift+F10 opens it, Escape closes.
 */
const PressPeekPreview = React.forwardRef<HTMLDivElement, PressPeekPreviewProps>(
  ({ children, preview, actions, holdMs = 350, onPress, open, onOpenChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(false);
    const isOpen = open ?? inner;
    const [hot, setHot] = React.useState<string | null>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const held = React.useRef(false);
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);

    const set = React.useCallback(
      (v: boolean) => {
        if (open === undefined) setInner(v);
        onOpenChange?.(v);
        if (!v) setHot(null);
      },
      [open, onOpenChange]
    );
    useOutsidePress(root, isOpen, () => set(false));

    const clear = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
    };
    const down = () => {
      held.current = false;
      clear();
      timer.current = setTimeout(() => {
        held.current = true;
        set(true);
      }, holdMs);
    };
    const move = (e: React.PointerEvent) => {
      if (!isOpen || !held.current) return;
      const el = document.elementFromPoint?.(e.clientX, e.clientY) as HTMLElement | null;
      setHot(el?.closest<HTMLElement>("[data-peek-action]")?.dataset.peekAction ?? null);
    };
    const up = () => {
      clear();
      if (held.current && hot) {
        const a = actions.find((x) => x.id === hot);
        set(false);
        a?.onSelect?.();
      } else if (!held.current) onPress?.();
      held.current = false;
    };

    return (
      <div ref={root} className={cn("relative inline-block", className)} {...props}>
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={clear}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
              e.preventDefault();
              set(true);
            } else if (e.key === "Escape") set(false);
          }}
          className="select-none rounded-md border border-border bg-card px-4 py-3 text-left text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [-webkit-touch-callout:none]"
        >
          {children}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.32, 0.72, 0, 1] }}
              style={{ transformOrigin: "top left" }}
              className="absolute left-0 top-full z-20 mt-2 w-60 max-w-[80vw] overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-lg"
            >
              <div className="border-b border-border p-3 text-sm">{preview}</div>
              <div role="menu" className="flex flex-col p-1">
                {actions.map((a) => (
                  <button
                    key={a.id}
                    role="menuitem"
                    type="button"
                    data-peek-action={a.id}
                    data-hot={hot === a.id || undefined}
                    onClick={() => {
                      set(false);
                      a.onSelect?.();
                    }}
                    className="flex h-10 w-full items-center rounded-sm px-2.5 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[hot=true]:bg-primary data-[hot=true]:text-primary-foreground"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
PressPeekPreview.displayName = "PressPeekPreview";

export { PressPeekPreview };
