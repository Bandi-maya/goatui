import * as React from "react";
import { cn } from "../lib/utils";

export interface FooterLinkWorker {
  label: string;
  href: string;
}

export interface FooterColumnWorker {
  title: string;
  links: FooterLinkWorker[];
}

export interface SiteFooterPropsWorker extends React.HTMLAttributes<HTMLElement> {
  /** Brand block: logo and tagline. */
  brand?: React.ReactNode;
  columns: FooterColumnWorker[];
  /** Bottom line, e.g. a copyright notice. */
  legal?: React.ReactNode;
  /** Right side of the bottom row, e.g. social links. */
  trailing?: React.ReactNode;
}

/** Page footer with a brand block, link columns and a legal row. Each column is a labelled nav. */
const SiteFooterWorker = React.forwardRef<HTMLElement, SiteFooterPropsWorker>(({ brand, columns, legal, trailing, className, ...props }, ref) => (
  <footer ref={ref} className={cn("border-t border-border bg-background px-6 py-12 text-sm text-foreground", className)} {...props}>
    <div
      className="mx-auto grid max-w-6xl gap-10 md:[grid-template-columns:var(--goat-footer-cols)]"
      style={{ ["--goat-footer-cols" as string]: `${brand ? "1.4fr " : ""}repeat(${Math.max(1, columns.length)}, minmax(0, 1fr))` }}
    >
      {brand ? <div data-footer-brand>{brand}</div> : null}
      {columns.map((c) => (
        <nav key={c.title} aria-label={c.title} data-footer-column>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.title}</h2>
          <ul className="space-y-2">
            {c.links.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href} className="text-foreground/80 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    {legal || trailing ? (
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
        <div>{legal}</div>
        <div>{trailing}</div>
      </div>
    ) : null}
  </footer>
));
SiteFooterWorker.displayName = "SiteFooterWorker";
export { SiteFooterWorker };
