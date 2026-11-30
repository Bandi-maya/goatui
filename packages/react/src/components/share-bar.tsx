"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconLink } from "../lib/sections";

export interface ShareBarItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface ShareBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  "aria-label": string;
  label?: string;
  items?: ShareBarItem[];
  /** Adds a copy-link button; supply the URL or it uses the current page URL. */
  copyLink?: boolean;
  linkUrl?: string;
  copiedLabel?: string;
}

/** Row of circular share buttons with an optional copy-link action. */
const ShareBar = React.forwardRef<HTMLElement, ShareBarProps>(
  ({ className, "aria-label": ariaLabel, label = "Share", items = [], copyLink = false, linkUrl, copiedLabel = "Copied", ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
    const copy = async () => {
      const url = linkUrl ?? (typeof window !== "undefined" ? window.location.href : "");
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        /* clipboard unavailable */
      }
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    };
    const btn =
      "inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-1.5 px-4 sm:px-6">
          {label && <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>}
          {items.map((item) =>
            item.href ? (
              <a key={item.label} href={item.href} aria-label={item.label} onClick={item.onClick} className={btn}>
                {item.icon ?? <span className="text-xs font-semibold">{item.label.slice(0, 2)}</span>}
              </a>
            ) : (
              <button key={item.label} type="button" aria-label={item.label} onClick={item.onClick} className={btn}>
                {item.icon ?? <span className="text-xs font-semibold">{item.label.slice(0, 2)}</span>}
              </button>
            )
          )}
          {copyLink && (
            <button type="button" onClick={copy} aria-label={copied ? copiedLabel : "Copy link"} className={cn(btn, copied && "border-success text-success")}>
              {copied ? <IconCheck size={16} /> : <IconLink size={16} />}
            </button>
          )}
          {copied && <span className="ml-1 text-xs font-medium text-success">{copiedLabel}</span>}
        </div>
      </section>
    );
  }
);
ShareBar.displayName = "ShareBar";

export { ShareBar };
