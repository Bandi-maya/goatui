"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Optional media or icon above the title. */
  media?: React.ReactNode;
  /** Buttons or links at the bottom. */
  footer?: React.ReactNode;
  /** Heading level for the title. Default 3. */
  headingLevel?: 2 | 3 | 4;
}

/** Content card on a glass lens with optional media, title, description and footer. */
export function GlassCard({ title, description, media, footer, headingLevel = 3, className, children, ...props }: GlassCardProps) {
  const H = `h${headingLevel}` as "h2";
  return (
    <GlassSurface radius={20} as="article" className={cn("w-full max-w-sm", className)} {...props}>
      <div className="space-y-2 p-5">
        {media}
        {title && <H className="m-0 text-base font-semibold">{title}</H>}
        {description && <p className="m-0 text-sm text-white/70">{description}</p>}
        {children}
        {footer && <div className="flex flex-wrap items-center gap-2 pt-1">{footer}</div>}
      </div>
    </GlassSurface>
  );
}
