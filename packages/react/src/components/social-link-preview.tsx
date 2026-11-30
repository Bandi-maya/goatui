import * as React from "react";
import { cn } from "../lib/utils";

export interface SocialLinkPreviewProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title" | "href"> {
  href: string;
  title: string;
  description?: string;
  imageSrc?: string;
  /** Site name; defaults to the hostname of href. */
  siteName?: string;
  /** Stack the image above the text instead of beside it. */
  stacked?: boolean;
}

const hostOf = (href: string) => {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

/** Link preview with image, title, description and host. The whole card is one link that opens in a new tab safely. */
const SocialLinkPreview = React.forwardRef<HTMLAnchorElement, SocialLinkPreviewProps>(({ href, title, description, imageSrc, siteName, stacked = false, className, ...props }, ref) => (
  <a
    ref={ref}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn("flex overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", stacked ? "flex-col" : "flex-row", className)}
    {...props}
  >
    {imageSrc && <img src={imageSrc} alt="" loading="lazy" className={cn("object-cover", stacked ? "h-40 w-full" : "size-24 shrink-0")} />}
    <span className="min-w-0 p-3">
      <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">{siteName ?? hostOf(href)}</span>
      <span className="mt-0.5 block truncate text-sm font-semibold">{title}</span>
      {description && <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">{description}</span>}
    </span>
  </a>
));
SocialLinkPreview.displayName = "SocialLinkPreview";

export { SocialLinkPreview };
