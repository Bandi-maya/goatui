"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface DriverRatingSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  driverName?: string;
  avatarUrl?: string;
  /** Preformatted delivery line, e.g. "Order #4821 · 29 Nov". */
  deliveryLine?: string;
  tags?: string[];
  submitLabel?: string;
  onSubmit?: (rating: number, tags: string[], comment: string) => void;
  title?: string;
}

/** Driver rating sheet: stars, feedback tags and a comment, submitted together. */
export const DriverRatingSheet = React.forwardRef<HTMLDivElement, DriverRatingSheetProps>(function DriverRatingSheet(
  { className, driverName, avatarUrl, deliveryLine, tags = ["On time", "Careful with package", "Friendly", "Good communication"], submitLabel = "Submit rating", onSubmit, title = "Rate your delivery", ...props }, ref
) {
  const [rating, setRating] = React.useState(0);
  const [picked, setPicked] = React.useState<string[]>([]);
  const [comment, setComment] = React.useState("");

  const toggleTag = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {(driverName || deliveryLine) && (
        <div className="mt-2 flex items-center gap-2">
          {driverName && (avatarUrl ? <img alt="" src={avatarUrl} className="size-8 rounded-full bg-muted object-cover" /> : <InitialsAvatar name={driverName} size={32} />)}
          <div className="min-w-0">
            {driverName && <p className="truncate text-sm font-medium text-foreground">{driverName}</p>}
            {deliveryLine && <p className="truncate text-xs tabular-nums text-muted-foreground">{deliveryLine}</p>}
          </div>
        </div>
      )}
      <div role="radiogroup" aria-label="Rating out of 5" className="mt-3 flex justify-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setRating(n)}
            className={cn("rounded-lg p-1 transition-transform hover:scale-110", FOCUS_RING)}
          >
            <svg viewBox="0 0 24 24" className={cn("size-8", n <= rating ? "fill-warning text-warning" : "fill-muted text-muted")} aria-hidden>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </button>
        ))}
      </div>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {tags.map((t) => {
            const on = picked.includes(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => toggleTag(t)}
                className={cn("min-h-8 rounded-full border px-3 text-xs font-medium transition-colors", FOCUS_RING, on ? "border-primary/60 bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:bg-muted")}
              >
                {t}
              </button>
            );
          })}
        </div>
      )}
      <label htmlFor="driver-comment" className="mt-4 block text-sm font-medium text-foreground">Comment <span className="font-normal text-muted-foreground">(optional)</span></label>
      <textarea
        id="driver-comment"
        rows={2}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className={cn("mt-1 w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        placeholder="Anything to add?"
      />
      <button
        type="button"
        disabled={rating === 0}
        onClick={() => onSubmit?.(rating, picked, comment.trim())}
        className={cn("mt-4 min-h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
      >
        {submitLabel}
      </button>
    </div>
  );
});
