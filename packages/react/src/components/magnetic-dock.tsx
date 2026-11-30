"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DockItem {
  label: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}

export interface MagneticDockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Items pinned in the dock. */
  items: DockItem[];
  /** Resting icon size in px. */
  baseSize?: number;
  /** Peak magnification at the pointer. */
  maxScale?: number;
}

/** An icon dock whose items magnify around the pointer and settle back when it leaves. Touch drags magnify too. */
const MagneticDock = React.forwardRef<HTMLDivElement, MagneticDockProps>(
  ({ items, baseSize = 48, maxScale = 1.55, className, onPointerMove, onPointerLeave, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement | null>(null);
    const [scales, setScales] = React.useState<number[]>(() => items.map(() => 1));

    React.useEffect(() => {
      setScales(items.map(() => 1));
    }, [items.length]);

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const el = inner.current;
      if (!el) return;
      const children = Array.from(el.querySelectorAll<HTMLElement>("[data-dock-item]"));
      const influence = baseSize * 2.4;
      setScales(
        children.map((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const t = Math.max(0, 1 - d / influence);
          return 1 + (maxScale - 1) * t * t;
        })
      );
    };
    const reset = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      setScales(items.map(() => 1));
    };

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="toolbar"
        aria-label="Quick launch"
        className={cn(
          "flex items-end gap-2 rounded-2xl border border-border bg-card/80 px-3 py-2 shadow-lg backdrop-blur",
          className
        )}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        {...props}
      >
        {items.map((item, i) => (
          <button
            key={item.label}
            type="button"
            data-dock-item
            aria-label={item.label}
            title={item.label}
            className="grid place-items-center rounded-xl border border-border bg-background text-foreground shadow-sm transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            style={{
              width: baseSize,
              height: baseSize,
              transform: `scale(${scales[i] ?? 1})`,
              transformOrigin: "bottom center",
            }}
            onClick={() => items[i].onSelect?.()}
          >
            {item.icon ?? item.label.charAt(0)}
          </button>
        ))}
      </div>
    );
  }
);
MagneticDock.displayName = "MagneticDock";

export { MagneticDock };
