"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface ArticleLink {
  title: string;
  /** Small label above the title. Defaults to "Previous" or "Next". */
  eyebrow?: string;
  href?: string;
}

export interface PrevNextArticleNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  prev?: ArticleLink;
  next?: ArticleLink;
  onNavigate?: (direction: "prev" | "next", link: ArticleLink) => void;
  /** Also move with the Left and Right arrow keys when focus is not in a field. */
  keyboard?: boolean;
}

/** Two stacked-on-mobile cards linking to the previous and next article. */
const PrevNextArticleNav = React.forwardRef<HTMLElement, PrevNextArticleNavProps>(
  ({ prev, next, onNavigate, keyboard = false, className, ...props }, ref) => {
    React.useEffect(() => {
      if (!keyboard) return;
      const h = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement | null;
        if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        if (e.key === "ArrowLeft" && prev) onNavigate?.("prev", prev);
        if (e.key === "ArrowRight" && next) onNavigate?.("next", next);
      };
      window.addEventListener("keydown", h);
      return () => window.removeEventListener("keydown", h);
    }, [keyboard, prev, next, onNavigate]);

    const card = (dir: "prev" | "next", link?: ArticleLink) => {
      if (!link) return <span aria-hidden className="hidden sm:block" />;
      const cls = cn("group flex min-h-16 items-center gap-3 rounded-md border border-border bg-card p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", dir === "next" && "flex-row-reverse text-right");
      const body = (
        <>
          {dir === "prev" ? <ChevronLeftIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5" /> : <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-muted-foreground">{link.eyebrow ?? (dir === "prev" ? "Previous" : "Next")}</span>
            <span className="block truncate text-sm font-medium text-foreground">{link.title}</span>
          </span>
        </>
      );
      return link.href ? (
        <a href={link.href} rel={dir} onClick={() => onNavigate?.(dir, link)} className={cls}>
          {body}
        </a>
      ) : (
        <button type="button" onClick={() => onNavigate?.(dir, link)} className={cls}>
          {body}
        </button>
      );
    };

    return (
      <nav ref={ref} aria-label="Article" className={cn("grid w-full grid-cols-1 gap-3 sm:grid-cols-2", className)} {...props}>
        {card("prev", prev)}
        {card("next", next)}
      </nav>
    );
  }
);
PrevNextArticleNav.displayName = "PrevNextArticleNav";

export { PrevNextArticleNav };
