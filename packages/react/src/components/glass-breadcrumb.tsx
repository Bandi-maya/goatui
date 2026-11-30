"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassBreadcrumbItem { label: string; href?: string; onClick?: () => void }

export interface GlassBreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Trail from root to current page. The last item is the current page. */
  items: readonly GlassBreadcrumbItem[];
}

/** Breadcrumb trail on a glass pill. The last item is marked aria-current="page". */
export function GlassBreadcrumb({ items, className, ...props }: GlassBreadcrumbProps) {
  return (
    <GlassSurface radius={999} className={cn("inline-block max-w-full", className)}>
      <nav aria-label="Breadcrumb" {...props}>
        <ol className="m-0 flex list-none flex-wrap items-center gap-1 px-4 py-1 text-sm">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={i} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="font-semibold">{it.label}</span>
                ) : (
                  <>
                    <a href={it.href ?? "#"} onClick={it.onClick ? (e) => { e.preventDefault(); it.onClick?.(); } : undefined} className={cn("inline-flex min-h-11 items-center rounded-md px-1 text-white/70 hover:text-white", glassFocus)}>
                      {it.label}
                    </a>
                    <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-2 text-white/50"><path d="M3 1.5 5.5 4 3 6.5" /></svg>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </GlassSurface>
  );
}
