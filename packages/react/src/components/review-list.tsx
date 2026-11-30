"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface Review {
  id: string;
  author: string;
  /** 1 to 5. */
  rating: number;
  title?: string;
  body: string;
  date: string;
  helpful?: number;
}

export type ReviewSort = "recent" | "highest" | "lowest" | "helpful";

export interface ReviewListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  reviews: readonly Review[];
  sort?: ReviewSort;
  defaultSort?: ReviewSort;
  onSortChange?: (sort: ReviewSort) => void;
  /** Called when the helpful button is pressed on a review. */
  onHelpful?: (id: string) => void;
}

const Stars = ({ n }: { n: number }) => (
  <span role="img" aria-label={`${n} out of 5`} className="inline-flex">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} viewBox="0 0 20 20" className={cn("h-4 w-4", i <= n ? "fill-primary" : "fill-border")} aria-hidden><path d="m10 1.5 2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.5l-5.2 2.9L6 11.6 1.6 7.6l5.9-.7z" /></svg>
    ))}
  </span>
);

/** Reviews with a star summary, a sort select and a helpful button that counts up. */
const ReviewList = React.forwardRef<HTMLDivElement, ReviewListProps>(({ reviews, sort, defaultSort = "recent", onSortChange, onHelpful, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<ReviewSort>(defaultSort);
  const [voted, setVoted] = React.useState<ReadonlySet<string>>(new Set());
  const s = sort ?? inner;
  const list = [...reviews];
  if (s === "highest") list.sort((a, b) => b.rating - a.rating);
  else if (s === "lowest") list.sort((a, b) => a.rating - b.rating);
  else if (s === "helpful") list.sort((a, b) => (b.helpful ?? 0) - (a.helpful ?? 0));
  const avg = reviews.length ? reviews.reduce((t, r) => t + r.rating, 0) / reviews.length : 0;
  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-foreground"><span className="text-2xl font-semibold tabular-nums">{avg.toFixed(1)}</span><Stars n={Math.round(avg)} /><span className="text-muted-foreground">{reviews.length} reviews</span></p>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="sr-only sm:not-sr-only">Sort</span>
          <select value={s} onChange={(e) => { const v = e.target.value as ReviewSort; if (sort === undefined) setInner(v); onSortChange?.(v); }} className="h-10 rounded-md border border-input bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="recent">Most recent</option><option value="highest">Highest</option><option value="lowest">Lowest</option><option value="helpful">Most helpful</option>
          </select>
        </label>
      </div>
      <ul className="flex flex-col divide-y divide-border rounded-md border border-border bg-card">
        {list.map((r) => {
          const did = voted.has(r.id);
          return (
            <li key={r.id} className="flex gap-3 p-3">
              <Initials name={r.author} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2"><span className="text-sm font-medium text-foreground">{r.author}</span><Stars n={r.rating} /><time className="text-xs text-muted-foreground">{r.date}</time></div>
                {r.title && <p className="mt-1 text-sm font-medium text-foreground">{r.title}</p>}
                <p className="mt-0.5 text-sm text-muted-foreground">{r.body}</p>
                <button type="button" aria-pressed={did} onClick={() => { setVoted((v) => new Set(v).add(r.id)); if (!did) onHelpful?.(r.id); }} className={cn("mt-2 inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", did ? "border-primary text-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
                  Helpful <span className="tabular-nums">{(r.helpful ?? 0) + (did ? 1 : 0)}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
ReviewList.displayName = "ReviewList";

export { ReviewList };
