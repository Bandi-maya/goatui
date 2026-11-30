"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "prose" | "full";

export interface PageContainerProps extends React.HTMLAttributes<HTMLElement> {
  size?: ContainerSize;
  /** Side padding. "none" removes it. Default "md". */
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "section" | "main" | "article";
}

const sizes: Record<ContainerSize, string> = { sm: "max-w-screen-sm", md: "max-w-screen-md", lg: "max-w-screen-lg", xl: "max-w-screen-xl", "2xl": "max-w-screen-2xl", prose: "max-w-[65ch]", full: "max-w-none" };
const pads = { none: "", sm: "px-3", md: "px-4 sm:px-6", lg: "px-6 sm:px-10" } as const;

/** Centered content column with max width presets and responsive side padding. prose is 65 characters wide for reading. */
export function PageContainer({ size = "xl", padding = "md", as: Tag = "div", className, ...props }: PageContainerProps) {
  return <Tag className={cn("mx-auto w-full", sizes[size], pads[padding], className)} {...props} />;
}
