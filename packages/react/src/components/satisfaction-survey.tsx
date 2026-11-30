"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SatisfactionResult {
  rating: number;
  comment: string;
}

export interface SatisfactionSurveyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  title?: string;
  question?: string;
  onSubmit?: (result: SatisfactionResult) => void;
}

const FACES: Array<{ value: number; label: string; mouth: string; eyebrow?: string }> = [
  { value: 1, label: "Terrible", mouth: "M8.5 14.5c.8-1.4 2-2 3.5-2s2.7.6 3.5 2" },
  { value: 2, label: "Bad", mouth: "M9 14.6c.7-.9 1.8-1.3 3-1.3s2.3.4 3 1.3" },
  { value: 3, label: "Okay", mouth: "M9 13.8h6" },
  { value: 4, label: "Good", mouth: "M9 12.6c.7.9 1.8 1.4 3 1.4s2.3-.5 3-1.4" },
  { value: 5, label: "Great", mouth: "M8.5 12.4c.8 1.3 2 2 3.5 2s2.7-.7 3.5-2" },
];

function Face({ value, mouth }: { value: number; mouth: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden className="h-7 w-7">
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10" r="0.4" fill="currentColor" />
      <circle cx="15" cy="10" r="0.4" fill="currentColor" />
      <path d={mouth} />
      <title>{value}</title>
    </svg>
  );
}

const SatisfactionSurvey = React.forwardRef<HTMLDivElement, SatisfactionSurveyProps>(
  (
    { className, title = "How did we do?", question = "Rate this conversation", onSubmit, ...props },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [rating, setRating] = React.useState<number | null>(null);
    const [comment, setComment] = React.useState("");
    const [sent, setSent] = React.useState(false);

    if (sent) {
      return (
        <div
          ref={ref}
          className={cn(
            "w-full max-w-full rounded-md border border-border bg-card p-5 text-center",
            "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
            className
          )}
          {...props}
        >
          <p className="font-serif text-lg text-foreground">Thanks for the feedback</p>
          <p className="mt-1 text-sm text-muted-foreground">It goes straight to the support team.</p>
        </div>
      );
    }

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
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{question}</p>
        <div className="mt-3 flex justify-between gap-1" role="radiogroup" aria-label={question}>
          {FACES.map((f) => {
            const active = rating === f.value;
            return (
              <motion.button
                key={f.value}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={f.label}
                title={f.label}
                onClick={() => setRating(f.value)}
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                className={cn(
                  "grid h-11 w-11 place-items-center rounded-full transition-colors duration-150",
                  active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Face value={f.value} mouth={f.mouth} />
              </motion.button>
            );
          })}
        </div>
        {rating !== null && (
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={2}
            placeholder="Anything to add? (optional)"
            aria-label="Optional comment"
            className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        )}
        <button
          type="button"
          disabled={rating === null}
          onClick={() => {
            onSubmit?.({ rating: rating ?? 0, comment });
            setSent(true);
          }}
          className="mt-3 min-h-11 w-full rounded-md bg-primary text-sm text-primary-foreground transition-opacity duration-150 enabled:hover:opacity-90 disabled:opacity-40"
        >
          Send feedback
        </button>
      </div>
    );
  }
);
SatisfactionSurvey.displayName = "SatisfactionSurvey";

export { SatisfactionSurvey };
