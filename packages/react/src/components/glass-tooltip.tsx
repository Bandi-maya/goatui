"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassTooltipProps {
  /** Tooltip text. Keep it short. */
  content: React.ReactNode;
  /** The trigger. One focusable element. */
  children: React.ReactElement<Record<string, unknown>>;
  side?: "top" | "bottom";
  className?: string;
}

/** Tooltip on a glass lens. Shows on hover and keyboard focus, hides on Escape. The trigger gets aria-describedby. */
export function GlassTooltip({ content, children, side = "top", className }: GlassTooltipProps) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const child = React.cloneElement(children, {
    "aria-describedby": open ? id : undefined,
  });
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      {child}
      {open && (
        <span className={cn("pointer-events-none absolute left-1/2 z-20 -translate-x-1/2", side === "top" ? "bottom-full mb-2" : "top-full mt-2")}>
          <GlassSurface radius={12} className={cn("w-max max-w-[16rem]", className)}>
            <span id={id} role="tooltip" className="block px-3 py-2 text-xs">{content}</span>
          </GlassSurface>
        </span>
      )}
    </span>
  );
}
