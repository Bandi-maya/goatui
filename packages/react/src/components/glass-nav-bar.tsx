"use client";

import * as React from "react";
import { GlassStage, type StageCtx } from "../glass/engine";
import { RECIPES, sdfRRx, useChildRect, useLens } from "../lib/glass-kit";
import { cn } from "../lib/utils";

export interface GlassNavItem {
  id: string;
  label: string;
}

export interface GlassNavBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: readonly GlassNavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Brand shown at the left. */
  brand?: React.ReactNode;
  /** Optional call to action at the right. */
  ctaLabel?: string;
  onCtaClick?: () => void;
}

/** Floating glass navigation bar with a sliding selection lens and a menu button on small screens. */
const GlassNavBar = React.forwardRef<HTMLDivElement, GlassNavBarProps>(
  ({ items, value, defaultValue, onValueChange, brand, ctaLabel, onCtaClick, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const current = value ?? inner;
    const index = Math.max(0, items.findIndex((i) => i.id === current));
    const [open, setOpen] = React.useState(false);
    const links = React.useRef<HTMLDivElement>(null);
    const box = React.useRef<HTMLElement>(null);
    const rect = useChildRect(links, index, box, [open]);
    const ind = useLens(rect);
    const menuId = React.useId();
    const draw = React.useCallback(
      ({ W, H, glass4 }: StageCtx) => {
        const hw = W / 2 - 10, hh = H / 2 - 8;
        glass4({ sdf: sdfRRx(W / 2, H / 2, hw, hh, 24), x0: 10, y0: 8, x1: W - 10, y1: H - 8, ...RECIPES.strip });
        if (ind.width > 0) {
          const cx = ind.left + ind.width / 2, cy = ind.top + ind.height / 2, w = ind.width / 2, h = ind.height / 2;
          glass4({ sdf: sdfRRx(cx, cy, w, h, Math.min(17, h)), x0: cx - w, y0: cy - h, x1: cx + w, y1: cy + h, ...RECIPES.capSel });
        }
      },
      [ind]
    );
    const select = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
      setOpen(false);
    };
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <GlassStage height={open ? 236 : 64} draw={draw}>
          <nav ref={box} aria-label="Primary" className="absolute inset-0 flex flex-wrap items-start gap-x-2 px-6 py-3 text-white">
            <span className="flex h-10 items-center text-sm font-semibold">{brand}</span>
            <div
              ref={links}
              id={menuId}
              className={cn("order-last w-full flex-col gap-1 md:order-none md:ml-4 md:flex md:w-auto md:flex-row", open ? "flex" : "hidden")}
            >
              {items.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-current={n.id === current ? "page" : undefined}
                  onClick={() => select(n.id)}
                  className="min-h-11 rounded-full px-4 text-left text-sm font-medium transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {n.label}
                </button>
              ))}
            </div>
            <span className="ml-auto flex items-center gap-1">
              {ctaLabel && (
                <button type="button" onClick={onCtaClick} className="hidden min-h-11 rounded-full px-4 text-sm font-semibold transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:block">
                  {ctaLabel}
                </button>
              )}
              <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpen((v) => !v)}
                className="flex size-11 items-center justify-center rounded-full transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </button>
            </span>
          </nav>
        </GlassStage>
      </div>
    );
  }
);
GlassNavBar.displayName = "GlassNavBar";

export { GlassNavBar };
