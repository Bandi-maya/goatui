"use client";

import * as React from "react";
import { ModalShell, modalBtnGhost, modalBtnPrimary, useControllable } from "../lib/modal-core";
import { cn } from "../lib/utils";

export interface FeedbackModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  /** Number of rating stars. */
  max?: number;
  commentLabel?: string;
  /** Require a rating before submit. */
  requireRating?: boolean;
  onSubmit: (feedback: { rating: number; comment: string }) => void;
  className?: string;
}

/** Star rating plus an optional comment. The rating is a radio group, so arrow keys work. */
function FeedbackModal({ open, defaultOpen, onOpenChange, title = "How was it?", description, max = 5, commentLabel = "Comments (optional)", requireRating = true, onSubmit, className }: FeedbackModalProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const [rating, setRating] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const id = React.useId();
  React.useEffect(() => {
    if (isOpen) (setRating(0), setComment(""));
  }, [isOpen]);
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  return (
    <ModalShell open={isOpen} onOpenChange={set} title={title} description={description} className={className}>
      <div role="radiogroup" aria-label="Rating" className="mt-4 flex gap-1"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") (e.preventDefault(), setRating((r) => Math.min(max, r + 1)));
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") (e.preventDefault(), setRating((r) => Math.max(1, r - 1)));
        }}>
        {stars.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} ${n === 1 ? "star" : "stars"}`} tabIndex={rating === n || (rating === 0 && n === 1) ? 0 : -1}
            onClick={() => setRating(n)}
            className={cn("grid size-10 cursor-pointer place-items-center rounded-lg text-2xl transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n <= rating ? "text-primary" : "text-muted-foreground/40")}>
            <span aria-hidden>{n <= rating ? "★" : "☆"}</span>
          </button>
        ))}
      </div>
      <label htmlFor={id} className="mt-4 block text-sm font-medium">{commentLabel}</label>
      <textarea id={id} rows={3} value={comment} onChange={(e) => setComment(e.target.value)} className="mt-1.5 w-full rounded-lg border border-input bg-background p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" className={modalBtnGhost} onClick={() => set(false)}>Not now</button>
        <button type="button" className={modalBtnPrimary} disabled={requireRating && rating === 0} onClick={() => (onSubmit({ rating, comment: comment.trim() }), set(false))}>Send</button>
      </div>
    </ModalShell>
  );
}
FeedbackModal.displayName = "FeedbackModal";

export { FeedbackModal };
