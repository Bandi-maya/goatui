"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CommentItem {
  id: string;
  author: string;
  body: string;
  /** Relative time, for example "2h ago". */
  time: string;
}

export interface CommentThreadProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  comments: readonly CommentItem[];
  /** Called with the trimmed text when the reply form is submitted. The form is hidden without it. */
  onPost?: (text: string) => void;
  placeholder?: string;
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

const CommentThread = React.forwardRef<HTMLElement, CommentThreadProps>(
  ({ comments, onPost, placeholder = "Add a comment", className, ...props }, ref) => {
    const [draft, setDraft] = React.useState("");
    return (
      <section
        ref={ref}
        aria-label="Comments"
        className={cn("w-full rounded-2xl border border-border/60 bg-background/60 p-4 backdrop-blur-xl", className)}
        {...props}
      >
        <ul className="flex flex-col gap-4">
          {comments.map((c) => (
            <li key={c.id} className="flex gap-3">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                {initials(c.author)}
              </span>
              <div className="min-w-0">
                <p className="flex items-baseline gap-2 text-sm">
                  <strong className="font-semibold text-foreground">{c.author}</strong>
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                </p>
                <p className="text-sm text-foreground/90">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
        {onPost && (
          <form
            className="mt-4 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (!text) return;
              onPost(text);
              setDraft("");
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={placeholder}
              aria-label={placeholder}
              className="min-h-11 flex-1 rounded-lg border border-input bg-background/50 px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Post
            </button>
          </form>
        )}
      </section>
    );
  }
);
CommentThread.displayName = "CommentThread";

export { CommentThread };
