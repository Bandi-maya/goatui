"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { GlassStage, type StageCtx } from "../glass/engine";
import { RECIPES, sdfRRx } from "../lib/glass-kit";
import { cn } from "../lib/utils";

export interface GlassDrawerLink {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
}

export interface GlassDrawerProps {
  /** Element that opens the drawer, rendered via asChild. */
  children?: React.ReactElement;
  title: string;
  links: readonly GlassDrawerLink[];
  side?: "left" | "right";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const linkCls = "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Side drawer drawn as a tall glass lens. Focus is trapped; Escape, the backdrop and the close button dismiss it. */
function GlassDrawer({ children, title, links, side = "left", open, defaultOpen, onOpenChange, className }: GlassDrawerProps) {
  const draw = React.useCallback(({ W, H, glass4 }: StageCtx) => {
    glass4({ sdf: sdfRRx(W / 2, H / 2, W / 2 - 6, H / 2 - 6, 20), x0: 6, y0: 6, x1: W - 6, y1: H - 6, ...RECIPES.cap });
  }, []);
  const stageH = typeof window === "undefined" ? 640 : Math.max(320, window.innerHeight - 32);
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children && <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <DialogPrimitive.Content
          className={cn("fixed top-4 z-50 w-72 max-w-[calc(100vw-2rem)] outline-none", side === "left" ? "left-4" : "right-4", className)}
          aria-describedby={undefined}
        >
          <GlassStage height={stageH} draw={draw}>
            <div className="absolute inset-0 px-5 py-5 text-white">
              <div className="flex items-center justify-between">
                <DialogPrimitive.Title className="px-1 text-base font-semibold">{title}</DialogPrimitive.Title>
                <DialogPrimitive.Close aria-label="Close menu" className="flex size-11 items-center justify-center rounded-full transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <svg viewBox="0 0 10 10" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
                </DialogPrimitive.Close>
              </div>
              <nav aria-label={title} className="mt-2">
                <ul>
                  {links.map((l) => (
                    <li key={l.id}>
                      <DialogPrimitive.Close asChild>
                        {l.href ? (
                          <a href={l.href} onClick={l.onSelect} className={linkCls}>{l.label}</a>
                        ) : (
                          <button type="button" onClick={l.onSelect} className={cn(linkCls, "w-full text-left")}>{l.label}</button>
                        )}
                      </DialogPrimitive.Close>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </GlassStage>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { GlassDrawer };
