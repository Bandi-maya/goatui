"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GAP_CLASS, type GapToken } from "../lib/layout";

type Tag = "div" | "section" | "ul" | "ol" | "nav" | "header" | "footer";

export interface StackProps extends React.HTMLAttributes<HTMLElement> {
  gap?: GapToken;
  align?: "start" | "center" | "end" | "stretch";
  as?: Tag;
}
export interface ClusterProps extends React.HTMLAttributes<HTMLElement> {
  gap?: GapToken;
  justify?: "start" | "center" | "end" | "between";
  align?: "start" | "center" | "end" | "baseline";
  /** Wrap to the next line. Default true. */
  wrap?: boolean;
  as?: Tag;
}

const alignS = { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch" } as const;
const alignC = { start: "items-start", center: "items-center", end: "items-end", baseline: "items-baseline" } as const;
const justify = { start: "justify-start", center: "justify-center", end: "justify-end", between: "justify-between" } as const;

/** Vertical stack with a gap token. Use as="ul" for lists (add role="list" if you remove list styles). */
export function Stack({ gap = 4, align = "stretch", as: Tag = "div", className, ...props }: StackProps) {
  return <Tag className={cn("flex flex-col", GAP_CLASS[gap], alignS[align], className)} {...(props as React.HTMLAttributes<HTMLElement>)} />;
}

/** Horizontal group that wraps, with a gap token. For button rows, tags and toolbars. */
export function Cluster({ gap = 2, justify: j = "start", align = "center", wrap = true, as: Tag = "div", className, ...props }: ClusterProps) {
  return <Tag className={cn("flex", wrap && "flex-wrap", GAP_CLASS[gap], justify[j], alignC[align], className)} {...(props as React.HTMLAttributes<HTMLElement>)} />;
}
