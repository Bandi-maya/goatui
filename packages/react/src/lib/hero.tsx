"use client";

import * as React from "react";
import { cn } from "./utils";

export interface HeroCtaProps {
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryHref?: string;
  secondaryHref?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function HeroChevron({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

/** The shared hero action row: solid primary with chevron, quiet secondary. */
export function HeroCtas({ primaryLabel, secondaryLabel, primaryHref = "#", secondaryHref = "#", onPrimaryClick, onSecondaryClick }: HeroCtaProps) {
  if (!primaryLabel && !secondaryLabel) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      {primaryLabel && (
        <a
          href={primaryHref}
          onClick={onPrimaryClick}
          className="flex h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {primaryLabel}
          <HeroChevron />
        </a>
      )}
      {secondaryLabel && (
        <a
          href={secondaryHref}
          onClick={onSecondaryClick}
          className="flex h-11 items-center rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {secondaryLabel}
        </a>
      )}
    </div>
  );
}

export interface HeroBaseProps extends React.HTMLAttributes<HTMLElement>, HeroCtaProps {
  eyebrow?: string;
  title: string;
  sub?: string;
  "aria-label": string;
}

export function HeroEyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-[11px] font-bold uppercase tracking-widest text-primary", className)}>{children}</p>;
}

export function HeroTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h1 className={cn("mt-2 max-w-xl text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl", className)}>{children}</h1>;
}

export function HeroSub({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mt-3 max-w-md text-sm leading-relaxed text-muted-foreground", className)}>{children}</p>;
}
