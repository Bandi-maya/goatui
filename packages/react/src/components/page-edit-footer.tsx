import * as React from "react";
import { cn } from "../lib/utils";

export interface PageEditFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Link to edit the page source. */
  editHref: string;
  updated: string;
  updatedBy?: string;
  contributors?: string[];
}

/** The foot of a docs page: an Edit this page link, who changed it last and when, and contributor initials. */
const PageEditFooter = React.forwardRef<HTMLElement, PageEditFooterProps>(({ editHref, updated, updatedBy, contributors = [], className, ...props }, ref) => (
  <footer ref={ref} className={cn("flex w-[40rem] max-w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4", className)} {...props}>
    <p className="m-0 text-sm text-muted-foreground">Last updated {updated}{updatedBy ? " by " + updatedBy : ""}</p>
    <div className="flex items-center gap-3">
      {contributors.length > 0 && <ul aria-label="Contributors" className="m-0 flex list-none p-0">{contributors.slice(0, 5).map((c) => <li key={c} aria-label={c} className="-ml-1.5 first:ml-0"><span aria-hidden className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-semibold text-foreground">{c.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase()}</span></li>)}</ul>}
      <a href={editHref} className="inline-flex h-11 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground no-underline transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Edit this page</a>
    </div>
  </footer>
));
PageEditFooter.displayName = "PageEditFooter";
export { PageEditFooter };
