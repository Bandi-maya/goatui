"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Ask the host a question for the Q&A episode. */
export interface PodcastQaPromptCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  show?: string;
  deadlineLabel?: string;
  onSubmit?: (question: string) => void;
}

export const PodcastQaPromptCard = React.forwardRef<HTMLDivElement, PodcastQaPromptCardProps>(
  function PodcastQaPromptCard(
    {
      className,
      show = "Builder's Diary",
      deadlineLabel = "by Thursday",
      onSubmit,
      ...props
    },
    ref
  ) {
    const [question, setQuestion] = React.useState("");
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Ask the host</h4>
        {sent ? (
          <p role="status" className="mt-2 text-sm text-success">
            Question sent. If it gets picked, you will hear it on Friday's episode.
          </p>
        ) : (
          <>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {show} is collecting questions {deadlineLabel}.
            </p>
            <textarea
              aria-label="Your question for the host"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={2}
              placeholder="What should they answer next?"
              className="mt-2.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="button"
              disabled={question.trim().length < 8}
              onClick={() => {
                setSent(true);
                onSubmit?.(question.trim());
              }}
              className="mt-2 w-full rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
            >
              Send question
            </button>
          </>
        )}
      </div>
    );
  }
);

export default PodcastQaPromptCard;
