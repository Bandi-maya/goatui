"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowTooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content"> {
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  /** pointer: sharp arrow. rounded: soft arrow. none: no arrow. Default "pointer". */
  arrow?: "pointer" | "rounded" | "none";
  /** Delay before opening on hover, ms. Focus opens at once. Default 0. */
  delay?: number;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

const pos = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
} as const;
const arrowPos = {
  top: "left-1/2 top-full -translate-x-1/2 -translate-y-1/2",
  bottom: "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2",
  left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2",
  right: "right-full top-1/2 translate-x-1/2 -translate-y-1/2",
} as const;

/** Tooltip with an arrow in two looks, on any side. Opens on hover and focus, closes on Escape. */
export function ArrowTooltip({ content, side = "top", arrow = "pointer", delay = 0, children, className, ...props }: ArrowTooltipProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = React.useId();
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const show = (wait: number) => { clearTimeout(timer.current); if (wait > 0) timer.current = setTimeout(() => setOpen(true), wait); else setOpen(true); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  const trigger = React.cloneElement(children, { "aria-describedby": open ? id : children.props["aria-describedby"] });
  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => show(delay)}
      onMouseLeave={hide}
      onFocus={() => show(0)}
      onBlur={hide}
      onKeyDown={(e) => { if (e.key === "Escape") hide(); }}
      {...props}
    >
      {trigger}
      {open && (
        <span id={id} role="tooltip" className={cn("pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-md", pos[side])}>
          {content}
          {arrow !== "none" && <span aria-hidden="true" className={cn("absolute size-2 rotate-45 bg-foreground", arrow === "rounded" && "rounded-[2px]", arrowPos[side])} />}
        </span>
      )}
    </span>
  );
}
