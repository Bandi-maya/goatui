import * as React from "react";
import { cn } from "../lib/utils";
import type { CrumbItem } from "./crumb-types";

export interface TerminalBreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly CrumbItem[];
  onSelect?: (id: string) => void;
  /** Prompt symbol before the path. */
  prompt?: string;
}

/** Path as a shell prompt: slash-separated segments in monospace and a blinking caret. */
const TerminalBreadcrumb = React.forwardRef<HTMLElement, TerminalBreadcrumbProps>(({ items, onSelect, prompt = "~", className, ...props }, ref) => (
  <nav ref={ref} aria-label="Breadcrumb" className={cn("max-w-full overflow-x-auto rounded-md border border-border bg-muted px-3 py-1 font-mono text-sm", className)} {...props}>
    <ol className="flex items-center whitespace-nowrap">
      <li aria-hidden className="mr-1 text-muted-foreground">{prompt}</li>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        const cls = cn("flex h-11 items-center rounded-sm px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", last ? "font-semibold text-foreground" : "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline");
        return (
          <li key={it.id} className="flex items-center">
            <span aria-hidden className="text-muted-foreground">/</span>
            {it.href && !last ? <a href={it.href} onClick={() => onSelect?.(it.id)} className={cls}>{it.label}</a> : <button type="button" aria-current={last ? "page" : undefined} onClick={() => onSelect?.(it.id)} className={cls}>{it.label}</button>}
          </li>
        );
      })}
      <li aria-hidden className="ml-1 h-4 w-2 animate-pulse bg-foreground motion-reduce:animate-none" />
    </ol>
  </nav>
));
TerminalBreadcrumb.displayName = "TerminalBreadcrumb";

export { TerminalBreadcrumb };
