"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { parseRatio } from "../lib/layout";

export interface AspectRatioBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 1.5, "16/9" or "4:3". Default 16/9. A bad value falls back to 16/9. */
  ratio?: number | string;
  /** Make a single child (image or video) fill the box and crop to cover. */
  cover?: boolean;
}

/** Box that keeps a fixed width to height ratio using the CSS aspect-ratio property. Reserve space for images and video so the page does not jump. */
export function AspectRatioBox({ ratio = 16 / 9, cover = false, className, style, ...props }: AspectRatioBoxProps) {
  const r = parseRatio(ratio) ?? 16 / 9;
  return <div className={cn("relative w-full overflow-hidden", cover && "[&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover", className)} style={{ aspectRatio: String(r), ...style }} {...props} />;
}
