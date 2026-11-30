"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon } from "../lib/icons";

export interface HelpArticle {
  id: string;
  title: string;
  path: string;
  views: string;
}

export interface HelpResultGroup {
  category: string;
  articles: HelpArticle[];
}

export interface HelpCenterResultsProps extends React.HTMLAttributes<HTMLDivElement> {
  query?: string;
  groups?: HelpResultGroup[];
  title?: string;
  onOpen?: (id: HelpArticle["id"]) => void;
}

const DEFAULT_GROUPS: HelpResultGroup[] = [
  {
    category: "Billing",
    articles: [
      { id: "h1", title: "Add GST details to invoices", path: "Billing / Invoices", views: "2.1k" },
      { id: "h2", title: "Change your plan mid-cycle", path: "Billing / Plans", views: "1.4k" },
    ],
  },
  {
    category: "Workspace",
    articles: [
      { id: "h3", title: "Invite teammates and set roles", path: "Workspace / Members", views: "3.8k" },
    ],
  },
];

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-warning/30 text-inherit">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

const HelpCenterResults = React.forwardRef<HTMLDivElement, HelpCenterResultsProps>(
  ({ className, query = "invoice", groups = DEFAULT_GROUPS, title = "Help center", onOpen, ...props }, ref) => {
    const total = groups.reduce((n, g) => n + g.articles.length, 0);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <p className="text-xs tabular-nums text-muted-foreground">
            {total} results for &ldquo;{query}&rdquo;
          </p>
        </div>
        {groups.map((g) => (
          <div key={g.category} className="mb-3 last:mb-0">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{g.category}</p>
            <ul className="divide-y divide-dashed divide-border rounded-md border border-border">
              {g.articles.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => onOpen?.(a.id)}
                    className="flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left transition-colors duration-150 hover:bg-muted/50"
                  >
                    <FileIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">
                        <Highlight text={a.title} query={query} />
                      </span>
                      <span className="block text-[11px] text-muted-foreground">{a.path}</span>
                    </span>
                    <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{a.views} views</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
);
HelpCenterResults.displayName = "HelpCenterResults";

export { HelpCenterResults };
