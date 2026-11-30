"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HIDE_FROM, SHOW_FROM, type Breakpoint, type DisplayKind } from "../lib/layout";

export interface ResponsiveVisibilityProps extends React.HTMLAttributes<HTMLElement> {
  /** Show only from this breakpoint up (hidden below). */
  showFrom?: Breakpoint;
  /** Hide from this breakpoint up (shown below). */
  hideFrom?: Breakpoint;
  /** Display used when visible. Default block. */
  display?: DisplayKind;
  as?: "div" | "span" | "section" | "aside" | "nav";
}

/** Show or hide content by screen width with CSS only (no JavaScript, no layout flash). Hidden content uses display none, so it also leaves the accessibility tree and the tab order. Set one of showFrom or hideFrom; with neither it renders a plain element. */
export function ResponsiveVisibility({ showFrom, hideFrom, display = "block", as: Tag = "div", className, ...props }: ResponsiveVisibilityProps) {
  const cls = showFrom ? SHOW_FROM[showFrom][display] : hideFrom ? HIDE_FROM[hideFrom][display] : "";
  return <Tag className={cn(cls, className)} {...(props as React.HTMLAttributes<HTMLElement>)} />;
}
