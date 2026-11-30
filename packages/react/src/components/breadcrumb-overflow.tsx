"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { ChevronRightIcon, MoreIcon } from "../lib/nav-icons";

export interface Crumb {
  id: string;
  label: string;
  href?: string;
}

export interface BreadcrumbOverflowProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  crumbs: readonly Crumb[];
  /** Crumbs kept at the end. The first crumb is always kept. */
  keepLast?: number;
  /** Collapse only when there are more crumbs than this. */
  maxVisible?: number;
  onSelect?: (crumb: Crumb) => void;
}

/** Breadcrumb that folds its middle into a "…" menu when the trail is long. */
const BreadcrumbOverflow = React.forwardRef<HTMLElement, BreadcrumbOverflowProps>(
  ({ crumbs, keepLast = 2, maxVisible = 4, onSelect, className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const menu = React.useRef<HTMLLIElement>(null);
    useOutsidePress(menu, open, () => setOpen(false));
    const fold = crumbs.length > maxVisible;
    const head = crumbs[0];
    const tail = fold ? crumbs.slice(-keepLast) : crumbs.slice(1);
    const hidden = fold ? crumbs.slice(1, crumbs.length - keepLast) : [];
    const last = crumbs[crumbs.length - 1];

    const item = (c: Crumb) => {
      const cur = c.id === last?.id;
      const cls = cn("inline-flex h-9 max-w-[10rem] items-center truncate rounded-md px-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground");
      return c.href ? (
        <a href={c.href} aria-current={cur ? "page" : undefined} onClick={() => onSelect?.(c)} className={cls}>
          {c.label}
        </a>
      ) : (
        <button type="button" aria-current={cur ? "page" : undefined} onClick={() => onSelect?.(c)} className={cls}>
          {c.label}
        </button>
      );
    };
    const sep = <ChevronRightIcon aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;

    return (
      <nav ref={ref} aria-label="Breadcrumb" className={className} {...props}>
        <ol className="flex flex-wrap items-center gap-0.5">
          {head && <li className="flex items-center gap-0.5">{item(head)}</li>}
          {hidden.length > 0 && (
            <li ref={menu} className="relative flex items-center gap-0.5" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
              {sep}
              <button type="button" aria-label={`Show ${hidden.length} hidden levels`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <MoreIcon className="h-4 w-4" />
              </button>
              {open && (
                <div role="menu" className="absolute left-0 top-full z-20 mt-1 min-w-40 rounded-md border border-border bg-popover p-1 shadow-md">
                  {hidden.map((c) => (
                    <button key={c.id} role="menuitem" type="button" onClick={() => { setOpen(false); onSelect?.(c); }} className="flex h-9 w-full items-center rounded-sm px-2.5 text-left text-sm text-popover-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </li>
          )}
          {tail.map((c) => (
            <li key={c.id} className="flex items-center gap-0.5">
              {sep}
              {item(c)}
            </li>
          ))}
        </ol>
      </nav>
    );
  }
);
BreadcrumbOverflow.displayName = "BreadcrumbOverflow";

export { BreadcrumbOverflow };
