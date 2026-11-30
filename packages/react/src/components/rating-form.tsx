"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Textarea } from "./textarea";
import { FxCheck, FxStar } from "./forms-extras-shared";

export interface RatingFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  title?: string;
  submitLabel?: string;
  onSubmit?: (rating: number, feedback: string) => void;
}

const HINTS = ["", "Not great", "Could be better", "Okay", "Good", "Loved it"];

const RatingForm = React.forwardRef<HTMLDivElement, RatingFormProps>(
  ({ className, title = "Rate your experience", submitLabel = "Send feedback", onSubmit, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [rating, setRating] = React.useState(0);
    const [hover, setHover] = React.useState(0);
    const [feedback, setFeedback] = React.useState("");
    const [sent, setSent] = React.useState(false);
    const shown = hover || rating;

    if (sent) {
      return (
        <div
          ref={ref}
          className={cn("w-full max-w-full rounded-md border border-border bg-card p-5 text-center shadow-sm", className)}
          {...props}
        >
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FxCheck size={18} strokeWidth={2.5} />
          </span>
          <p className="mt-2 text-sm font-bold text-foreground">Thanks for the feedback</p>
          <p className="mt-0.5 text-xs text-muted-foreground">You gave {rating} out of 5.</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-3 text-xs font-semibold text-primary underline-offset-2 hover:underline"
          >
            Change your rating
          </button>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-4 shadow-sm sm:p-5", className)}
        {...props}
      >
        <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
        <div className="mt-2.5 flex items-center gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <motion.button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.88 }}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onFocus={() => setHover(n)}
              onBlur={() => setHover(0)}
              onClick={() => setRating(n)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
            >
              <FxStar size={24} filled={n <= shown} className={n <= shown ? "text-primary" : "text-muted-foreground/40"} />
            </motion.button>
          ))}
          <span className="ml-1 text-xs font-medium text-muted-foreground" aria-live="polite">
            {HINTS[shown]}
          </span>
        </div>
        {rating > 0 && (
          <div className="mt-3">
            <Textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder={rating <= 3 ? "What went wrong?" : "Anything to add? (optional)"}
              aria-label="Written feedback"
              rows={3}
            />
            <Button
              className="mt-3 w-full"
              onClick={() => {
                onSubmit?.(rating, feedback);
                setSent(true);
              }}
            >
              {submitLabel}
            </Button>
          </div>
        )}
      </div>
    );
  }
);
RatingForm.displayName = "RatingForm";

export { RatingForm };
