"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface AnchorHeading {
  id: string;
  text: string;
  level?: 2 | 3 | 4;
  /** Section body under the heading. */
  body?: React.ReactNode;
}

export interface AnchorLinkHeadingsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  headings: readonly AnchorHeading[];
  /** Builds the string copied for a heading. Defaults to the current URL with the hash. */
  getLink?: (id: string) => string;
  onCopy?: (id: string, link: string) => void;
}

const LinkIcon = (p: React.SVGAttributes<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.4" />
    <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.33-1.33" />
  </svg>
);

/** Headings with a copy-link button. The button shows on hover and always on touch screens; copied state resets after two seconds. */
const AnchorLinkHeadings = React.forwardRef<HTMLDivElement, AnchorLinkHeadingsProps>(
  ({ headings, getLink, onCopy, className, ...props }, ref) => {
    const [copied, setCopied] = React.useState<string | null>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

    const copy = async (id: string) => {
      const link = getLink ? getLink(id) : `${window.location.origin}${window.location.pathname}#${id}`;
      try {
        await navigator.clipboard?.writeText(link);
      } catch {
        /* clipboard blocked: still report the intent below */
      }
      window.history?.replaceState?.(null, "", `#${id}`);
      setCopied(id);
      onCopy?.(id, link);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 2000);
    };

    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-6", className)} {...props}>
        {headings.map((h) => {
          const Tag = (`h${h.level ?? 2}`) as "h2" | "h3" | "h4";
          const done = copied === h.id;
          return (
            <section key={h.id} className="group">
              <Tag id={h.id} className={cn("flex scroll-mt-20 items-center gap-1 font-semibold text-foreground", h.level === 3 ? "text-lg" : h.level === 4 ? "text-base" : "text-xl")}>
                <span className="min-w-0">{h.text}</span>
                <button
                  type="button"
                  aria-label={done ? `Link to ${h.text} copied` : `Copy link to ${h.text}`}
                  onClick={() => copy(h.id)}
                  className={cn("inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-opacity hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", done ? "opacity-100" : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100")}
                >
                  {done ? <CheckIcon className="h-4 w-4 text-primary" /> : <LinkIcon className="h-4 w-4" />}
                </button>
                <span role="status" className="sr-only">{done ? "Copied" : ""}</span>
              </Tag>
              {h.body && <div className="mt-2 text-sm text-muted-foreground">{h.body}</div>}
            </section>
          );
        })}
      </div>
    );
  }
);
AnchorLinkHeadings.displayName = "AnchorLinkHeadings";

export { AnchorLinkHeadings };
