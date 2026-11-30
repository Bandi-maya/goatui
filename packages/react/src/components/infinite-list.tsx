"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InfiniteListProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => React.ReactNode;
  /** Called when the sentinel nears the viewport and more is available. */
  onLoadMore: () => void;
  hasMore: boolean;
  loading?: boolean;
  /** Text for the empty state. */
  empty?: string;
}

/** Appends rows as the user scrolls. An observer watches a sentinel, and a Load more button is the fallback. */
function InfiniteListInner<T>({ items, getKey, renderItem, onLoadMore, hasMore, loading = false, empty = "Nothing here yet", className, ...props }: InfiniteListProps<T>, ref: React.Ref<HTMLDivElement>) {
  const end = React.useRef<HTMLDivElement>(null);
  const cb = React.useRef(onLoadMore);
  cb.current = onLoadMore;
  React.useEffect(() => {
    const el = end.current;
    if (!el || !hasMore || loading || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((e) => { if (e[0]?.isIntersecting) cb.current(); }, { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, items.length]);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {items.length === 0 && !loading ? <p className="p-6 text-center text-sm text-muted-foreground">{empty}</p> : (
        <ul className="divide-y divide-border">{items.map((i) => <li key={getKey(i)}>{renderItem(i)}</li>)}</ul>
      )}
      <div ref={end} aria-hidden className="h-px" />
      {loading && <p role="status" className="p-3 text-center text-xs text-muted-foreground">Loading</p>}
      {hasMore && !loading && <button type="button" onClick={onLoadMore} className="h-11 w-full border-t border-border text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">Load more</button>}
    </div>
  );
}
const InfiniteList = React.forwardRef(InfiniteListInner) as <T>(p: InfiniteListProps<T> & { ref?: React.Ref<HTMLDivElement> }) => React.ReactElement;
(InfiniteList as unknown as { displayName: string }).displayName = "InfiniteList";

export { InfiniteList };
