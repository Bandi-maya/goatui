import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";
import type { CrumbItem } from "./crumb-types";

export interface PillChainBreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly CrumbItem[];
  onSelect?: (id: string) => void;
}

/** One joined capsule of crumbs separated by chevrons. The last crumb is filled. */
const PillChainBreadcrumb = React.forwardRef<HTMLElement, PillChainBreadcrumbProps>(({ items, onSelect, className, ...props }, ref) => (
  <nav ref={ref} aria-label="Breadcrumb" className={cn("max-w-full overflow-x-auto", className)} {...props}>
    <ol className="inline-flex items-center rounded-full border border-border bg-card p-1">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        const cls = cn("flex h-9 items-center whitespace-nowrap rounded-full px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", last ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground");
        return (
          <li key={it.id} className="flex items-center">
            {it.href && !last ? <a href={it.href} onClick={() => onSelect?.(it.id)} className={cls}>{it.label}</a> : <button type="button" aria-current={last ? "page" : undefined} onClick={() => onSelect?.(it.id)} className={cls}>{it.label}</button>}
            {!last && <ChevronRightIcon aria-hidden className="mx-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
          </li>
        );
      })}
    </ol>
  </nav>
));
PillChainBreadcrumb.displayName = "PillChainBreadcrumb";

export { PillChainBreadcrumb };
