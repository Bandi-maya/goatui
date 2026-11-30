import * as React from "react";
import { cn } from "../lib/utils";

export interface FooterLink {
  label: string;
  href: string;
}
export interface FooterColumn {
  title: string;
  links: readonly FooterLink[];
}

export interface SiteFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  columns: readonly FooterColumn[];
  /** Brand block, usually a logo and one line of text. */
  brand?: React.ReactNode;
  /** Bottom line, e.g. a copyright notice. */
  legal?: React.ReactNode;
  /** Right side of the bottom line, e.g. social links. */
  bottomEnd?: React.ReactNode;
}

/** Multi-column site footer. Each column is a labelled nav list. */
const SiteFooter = React.forwardRef<HTMLElement, SiteFooterProps>(({ columns, brand, legal, bottomEnd, className, ...props }, ref) => (
  <footer ref={ref} className={cn("border-t border-border bg-background px-6 py-10 text-sm", className)} {...props}>
    <div
      className="mx-auto grid max-w-5xl gap-8 sm:[grid-template-columns:var(--footer-cols)]"
      style={{ "--footer-cols": `${brand ? "1.4fr " : ""}repeat(${Math.max(1, columns.length)}, minmax(0, 1fr))` } as React.CSSProperties}
    >
      {brand && <div className="max-w-xs text-muted-foreground">{brand}</div>}
      {columns.map((c) => (
        <nav key={c.title} aria-label={c.title}>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{c.title}</h3>
          <ul className="mt-3 space-y-1">
            {c.links.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href} className="inline-flex min-h-8 items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    {(legal || bottomEnd) && (
      <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
        <div>{legal}</div>
        <div>{bottomEnd}</div>
      </div>
    )}
  </footer>
));
SiteFooter.displayName = "SiteFooter";

export { SiteFooter };
