"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const IconUp = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}><path d="m18 15-6-6-6 6" /></svg>
);

export interface QaQuestion {
  id: string;
  author: string;
  text: string;
  votes: number;
}

export interface QaQueueProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit" | "title"> {
  "aria-label": string;
  title?: string;
  questions?: QaQuestion[];
  defaultQuestions?: QaQuestion[];
  onQuestionsChange?: (questions: QaQuestion[]) => void;
  onAsk?: (text: string) => void;
  askPlaceholder?: string;
  askLabel?: string;
}

/** Live Q&A queue: ask a question, upvote others, most-wanted floats to the top. */
const QaQueue = React.forwardRef<HTMLElement, QaQueueProps>(
  ({ className, "aria-label": ariaLabel, title = "Q&A", questions, defaultQuestions = [], onQuestionsChange, onAsk, askPlaceholder = "Ask the speaker…", askLabel = "Ask", ...props }, ref) => {
    const [inner, setInner] = React.useState<QaQuestion[]>(defaultQuestions);
    const [draft, setDraft] = React.useState("");
    const [voted, setVoted] = React.useState<Set<string>>(new Set());
    const list = questions ?? inner;
    const sorted = React.useMemo(() => [...list].sort((a, b) => b.votes - a.votes), [list]);
    const update = (next: QaQuestion[]) => {
      if (questions === undefined) setInner(next);
      onQuestionsChange?.(next);
    };
    const vote = (id: string) => {
      const has = voted.has(id);
      const nextVoted = new Set(voted);
      if (has) nextVoted.delete(id);
      else nextVoted.add(id);
      setVoted(nextVoted);
      update(list.map((q) => (q.id === id ? { ...q, votes: q.votes + (has ? -1 : 1) } : q)));
    };
    const ask = (e: React.FormEvent) => {
      e.preventDefault();
      const text = draft.trim();
      if (!text) return;
      onAsk?.(text);
      if (questions === undefined) {
        update([...list, { id: `q-${Date.now()}`, author: "You", text, votes: 0 }]);
      }
      setDraft("");
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
          <form onSubmit={ask} className="mt-4 flex gap-2">
            <label className="sr-only" htmlFor="qa-input">Question</label>
            <input
              id="qa-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={askPlaceholder}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {askLabel}
            </button>
          </form>
          <ol className="mt-4 space-y-2">
            {sorted.map((q) => {
              const has = voted.has(q.id);
              return (
                <li key={q.id} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
                  <button
                    type="button"
                    aria-pressed={has}
                    aria-label={`Upvote question by ${q.author}`}
                    onClick={() => vote(q.id)}
                    className={cn(
                      "inline-flex min-h-11 shrink-0 flex-col items-center justify-center rounded-xl border px-2 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      has ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <IconUp size={14} />
                    {q.votes}
                  </button>
                  <div className="min-w-0">
                    <p className="text-sm leading-snug text-foreground">{q.text}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{q.author}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }
);
QaQueue.displayName = "QaQueue";

export { QaQueue };
