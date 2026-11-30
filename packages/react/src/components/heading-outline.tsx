"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeadingItem { level: number; text: string; element: HTMLElement; warning?: string }

export interface HeadingOutlineProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Element to scan. Default document.body. The outline's own headings are ignored. */
  root?: HTMLElement | null;
  title?: string;
  /** Called with the headings after each scan. */
  onScan?: (items: HeadingItem[]) => void;
}

/** Audit panel that lists the headings in a page (h1 to h6 and role=heading) as an indented outline, and flags problems: a skipped level (h2 then h4), no h1, more than one h1. Each item scrolls to its heading when pressed. Rescans when the page changes. Good for checking page structure while you build. */
export function HeadingOutline({ root, title = "Heading outline", onScan, className, ...props }: HeadingOutlineProps) {
  const self = React.useRef<HTMLElement>(null);
  const [items, setItems] = React.useState<HeadingItem[]>([]);
  const cb = React.useRef(onScan); cb.current = onScan;
  React.useEffect(() => {
    const scope = root ?? document.body;
    const scan = () => {
      const els = Array.from(scope.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6, [role='heading']")).filter((e) => !self.current?.contains(e));
      let prev = 0;
      const next: HeadingItem[] = els.map((el) => {
        const level = el.getAttribute("role") === "heading" ? Number(el.getAttribute("aria-level")) || 2 : Number(el.tagName[1]);
        const warning = prev > 0 && level > prev + 1 ? `Skipped from h${prev} to h${level}` : undefined;
        prev = level;
        return { level, text: (el.textContent ?? "").trim() || "(empty heading)", element: el, warning };
      });
      setItems(next);
      cb.current?.(next);
    };
    scan();
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(scan) : null;
    mo?.observe(scope, { subtree: true, childList: true, characterData: true });
    return () => mo?.disconnect();
  }, [root]);
  const h1s = items.filter((i) => i.level === 1).length;
  const global = items.length === 0 ? "No headings found" : h1s === 0 ? "No h1 on the page" : h1s > 1 ? `${h1s} h1 headings: use one` : null;
  return (
    <nav ref={self} aria-label={title} className={cn("rounded-xl border border-border bg-card p-3 text-sm text-card-foreground", className)} {...props}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      {global && <p role="status" className="mb-2 text-destructive"><span aria-hidden>! </span>{global}</p>}
      <ol className="space-y-0.5">
        {items.map((h, i) => (
          <li key={i} style={{ paddingLeft: (h.level - 1) * 14 }}>
            <button type="button" onClick={() => { if (!h.element.hasAttribute("tabindex")) h.element.setAttribute("tabindex", "-1"); h.element.focus(); h.element.scrollIntoView?.({ block: "center" }); }} className="flex min-h-11 w-full items-center gap-2 rounded px-2 text-left hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
              <span className="shrink-0 rounded bg-muted px-1 font-mono text-[11px]">h{h.level}</span>
              <span className="min-w-0 flex-1 truncate">{h.text}</span>
              {h.warning && <span className="shrink-0 text-xs text-destructive"><span aria-hidden>! </span>{h.warning}</span>}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
