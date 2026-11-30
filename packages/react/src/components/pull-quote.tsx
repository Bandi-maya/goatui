import * as React from "react";
import { cn } from "../lib/utils";

export interface PullQuoteProps extends Omit<React.HTMLAttributes<HTMLElement>, "cite" | "role"> {
  /** Who said it. */
  author?: React.ReactNode;
  /** Role or source line under the author. */
  authorRole?: React.ReactNode;
  /** URL of the source, set on the blockquote cite attribute. */
  citeUrl?: string;
}

/** Large quote with attribution. Uses figure, blockquote and figcaption. */
export const PullQuote = React.forwardRef<HTMLElement, PullQuoteProps>(({ author, authorRole, citeUrl, className, children, ...props }, ref) => (
  <figure ref={ref} className={cn("my-8 border-l-4 border-primary pl-6", className)} {...props}>
    <blockquote cite={citeUrl} className="text-2xl font-medium leading-snug tracking-tight text-foreground">{children}</blockquote>
    {(author || authorRole) && (
      <figcaption className="mt-4 text-sm text-muted-foreground">
        {author && <span className="font-semibold text-foreground">{author}</span>}
        {author && authorRole && <span aria-hidden="true">, </span>}
        {authorRole}
      </figcaption>
    )}
  </figure>
));
PullQuote.displayName = "PullQuote";
