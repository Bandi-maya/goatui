"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsArrowRight, DsFile, highlightMatch } from "./discovery-shared";

export interface SearchResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  title: string;
  description?: string;
  /** Breadcrumb or category path shown above the title. */
  category?: string;
  /** Query whose match is highlighted in title and description. */
  query?: string;
  icon?: React.ReactNode;
  meta?: string;
  selected?: boolean;
  onSelect?: () => void;
}

const SearchResultRow = React.forwardRef<HTMLDivElement, SearchResultRowProps>(
  (
    { title, description, category, query = "", icon, meta, selected = false, onSelect, className, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      role="option"
      aria-selected={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => e.key === "Enter" && onSelect?.()}
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 outline-none",
        selected ? "bg-accent" : "hover:bg-accent/60 focus-visible:bg-accent/60",
        className,
      )}
      {...props}
    >
      <span className="shrink-0 text-muted-foreground">{icon ?? <DsFile />}</span>
      <div className="min-w-0 flex-1">
        {category ? <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{category}</p> : null}
        <p className="truncate text-sm font-medium text-foreground">{highlightMatch(title, query)}</p>
        {description ? (
          <p className="truncate text-xs text-muted-foreground">{highlightMatch(description, query)}</p>
        ) : null}
      </div>
      {meta ? <span className="shrink-0 text-[11px] text-muted-foreground">{meta}</span> : null}
      <DsArrowRight width={12} height={12} className="shrink-0 text-muted-foreground/50" />
    </div>
  ),
);
SearchResultRow.displayName = "SearchResultRow";
export { SearchResultRow };
