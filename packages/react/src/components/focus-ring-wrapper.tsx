"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FocusRingWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  /** Gap between the control and the ring, px. Default 2. */
  offset?: 0 | 1 | 2 | 4;
  /** Draw the ring inside the box. For controls that touch their container. */
  inset?: boolean;
  /** Wrap inline content. Default false (block). */
  inline?: boolean;
}

const rad = { none: "rounded-none", sm: "rounded-sm", md: "rounded-md", lg: "rounded-lg", xl: "rounded-xl", full: "rounded-full" } as const;
const off = { 0: "ring-offset-0", 1: "ring-offset-1", 2: "ring-offset-2", 4: "ring-offset-4" } as const;

/** Gives any child a focus ring that shows for keyboard focus only (:focus-visible inside), not for mouse clicks. For custom controls whose own element cannot draw an outline, such as a hidden native input with a styled label. The ring uses the ring token and a 2px width. */
export function FocusRingWrapper({ radius = "md", offset = 2, inset = false, inline = false, className, ...props }: FocusRingWrapperProps) {
  return <div className={cn(inline ? "inline-flex" : "flex", rad[radius], "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ring-offset-background", inset ? "has-[:focus-visible]:ring-inset" : off[offset], className)} {...props} />;
}
