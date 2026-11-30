"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassStage, RECIPES, sdfRRx, sdfCirc, type StageCtx } from "../glass/engine";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Stage height in px. Default 160. */
  height?: number;
  /** Lens corner radius in px. Default 24. */
  radius?: number;
  /** Inset of the lens from the stage edge in px. Default 20. */
  inset?: number;
  /** Material: clear lens (cap), dark frosted (capPair) or bright selection (capSel). */
  material?: "cap" | "capPair" | "capSel";
  /** "circle" draws a round lens centered in the stage. */
  shape?: "rounded" | "circle";
}

/** A canvas-rendered liquid glass lens over a graphic stage. Children sit on top of the lens. */
const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ height = 160, radius = 24, inset = 20, material = "cap", shape = "rounded", className, children, ...props }, ref) => {
    const draw = React.useCallback(
      ({ W, H, glass4 }: StageCtx) => {
        if (shape === "circle") {
          const r = Math.max(8, Math.min(W, H) / 2 - inset);
          glass4({ sdf: sdfCirc(W / 2, H / 2, r), x0: W / 2 - r, y0: H / 2 - r, x1: W / 2 + r, y1: H / 2 + r, ...RECIPES[material] });
          return;
        }
        const hw = Math.max(8, W / 2 - inset), hh = Math.max(8, H / 2 - inset);
        const r = Math.min(radius, hw, hh);
        glass4({ sdf: sdfRRx(W / 2, H / 2, hw, hh, r), x0: W / 2 - hw, y0: H / 2 - hh, x1: W / 2 + hw, y1: H / 2 + hh, ...RECIPES[material] });
      },
      [shape, inset, radius, material]
    );
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <GlassStage height={height} draw={draw}>
          <div className="relative grid h-full place-items-center p-4 text-center text-white">{children}</div>
        </GlassStage>
      </div>
    );
  }
);
GlassPanel.displayName = "GlassPanel";

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Stage width class. Default max-w-xs. */
  stageClassName?: string;
}

/** Button with a glass lens behind its label. The control is a real button; the canvas is decoration. */
const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(({ stageClassName, className, children, ...props }, ref) => {
  const draw = React.useCallback(({ W, H, glass4 }: StageCtx) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRRx(W / 2, H / 2, hw, hh, hh), x0: 6, y0: 6, x1: W - 6, y1: H - 6, ...RECIPES.cap });
  }, []);
  return (
    <div className={cn("w-full max-w-xs", stageClassName)}>
      <GlassStage height={72} draw={draw} style={{ borderRadius: 999 }}>
        <button
          ref={ref}
          type="button"
          className={cn("absolute inset-0 min-h-11 w-full cursor-pointer rounded-full text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
          {...props}
        >
          {children}
        </button>
      </GlassStage>
    </div>
  );
});
GlassButton.displayName = "GlassButton";

export { GlassPanel, GlassButton };
