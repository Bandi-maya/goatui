"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkipLink { href: string; label: string }

export interface SkipLinksProps extends React.HTMLAttributes<HTMLElement> {
  /** Targets on the page. href is "#id". Default one link: Skip to main content (#main). */
  links?: SkipLink[];
  label?: string;
}

const DEFAULT: SkipLink[] = [{ href: "#main", label: "Skip to main content" }];

/** Skip links for the top of a page. Hidden until a link gets keyboard focus, then shown at the top left. Activating a link moves focus to the target (adding tabindex -1 if needed), because a bare hash jump scrolls but does not always move focus. Put it first in the page. */
export function SkipLinks({ links = DEFAULT, label = "Skip links", className, ...props }: SkipLinksProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#") || href.length < 2) return;
    const el = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!el) return;
    e.preventDefault();
    if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
    el.focus();
    el.scrollIntoView?.();
  };
  return (
    <nav aria-label={label} className={cn("sr-only focus-within:not-sr-only focus-within:fixed focus-within:left-2 focus-within:top-2 focus-within:z-50", className)} {...props}>
      <ul className="flex flex-col gap-1 rounded-lg border border-border bg-card p-1 shadow-lg">
        {links.map((l) => <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)} className="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium text-card-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">{l.label}</a></li>)}
      </ul>
    </nav>
  );
}
