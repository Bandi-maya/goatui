"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT } from "../lib/date-shared";

export interface CursorContextMenuItem {
  label: string;
  icon?: React.ReactNode;
}

export interface CursorContextMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: CursorContextMenuItem[];
  hint?: string;
  onSelect?: (label: string) => void;
}

const DEFAULT_ITEMS: CursorContextMenuItem[] = [
  { label: "Preview" },
  { label: "Copy link" },
  { label: "Pin to top" },
  { label: "Report" },
];

/** Migration of gallery MenuExtraFamily.CursorContextMenu. Menu opens at the pointer, clamped inside the canvas. */
export const CursorContextMenu = React.forwardRef<HTMLDivElement, CursorContextMenuProps>(function CursorContextMenu(
  { className, items = DEFAULT_ITEMS, hint = "Right-click anywhere in this canvas.", onSelect, ...props }, ref
) {
  const reduce = useReducedMotion();
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const [action, setAction] = React.useState("");
  const boxRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!pos) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setPos(null); };
    const ptr = (e: PointerEvent) => {
      if (boxRef.current && !(e.target as HTMLElement).closest?.("[data-ctx]")) setPos(null);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", ptr);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", ptr);
    };
  }, [pos]);

  const openAt = (e: React.MouseEvent) => {
    e.preventDefault();
    const r = boxRef.current!.getBoundingClientRect();
    const x = Math.min(e.clientX - r.left, r.width - 190);
    const y = Math.min(e.clientY - r.top, r.height - 210);
    setPos({ x: Math.max(4, x), y: Math.max(4, y) });
  };

  return (
    <div ref={ref} className={cn("flex w-full flex-col items-center justify-start gap-3 rounded-xl border border-border bg-background p-4 pt-6", className)} {...props}>
      <div
        ref={boxRef}
        onContextMenu={openAt}
        className="relative h-[220px] w-full max-w-[360px] select-none overflow-hidden rounded-xl border border-dashed border-border bg-card"
      >
        <p className="flex h-full items-center justify-center px-6 text-center text-xs text-muted-foreground">{hint}</p>
        <AnimatePresence>
          {pos && (
            <motion.div
              data-ctx
              role="menu"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
              style={{ left: pos.x, top: pos.y, transformOrigin: "0% 0%" }}
              className="absolute z-30 w-44 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl"
            >
              {items.map((it) => (
                <button
                  key={it.label}
                  type="button"
                  role="menuitem"
                  onClick={() => { setAction(it.label); setPos(null); onSelect?.(it.label); }}
                  className={cn("flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
                >
                  {it.icon && <span className="text-muted-foreground">{it.icon}</span>}
                  {it.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {action ? `Chose: ${action}` : "The menu opens where the pointer is, clamped inside."}
      </p>
    </div>
  );
});
