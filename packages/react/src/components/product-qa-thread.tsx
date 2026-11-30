"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QaAnswer { id: string; text: string; author: string; date: string; /** From the seller or brand. */ official?: boolean; helpful?: number }
export interface QaItem { id: string; question: string; author: string; date: string; answers: readonly QaAnswer[] }
export interface ProductQaThreadProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly QaItem[];
  onAsk?: (question: string) => void;
  onHelpful?: (answerId: string) => void;
}

/** Questions and answers for a product. Each question shows its first answer and folds the rest, seller answers carry an Official label, and a form at the top asks a new question. */
const ProductQaThread = React.forwardRef<HTMLDivElement, ProductQaThreadProps>(({ items, onAsk, onHelpful, className, ...props }, ref) => {
  const [text, setText] = React.useState(""), [open, setOpen] = React.useState<readonly string[]>([]), [voted, setVoted] = React.useState<readonly string[]>([]), [sent, setSent] = React.useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); const q = text.trim(); if (!q) return; onAsk?.(q); setText(""); setSent(true); };
  return (
    <div ref={ref} className={cn("w-full max-w-xl", className)} {...props}>
      <form onSubmit={submit} className="flex flex-col gap-2 rounded-md border border-border bg-card p-3">
        <label htmlFor="qa-ask" className="text-sm font-semibold text-foreground">Ask a question</label>
        <textarea id="qa-ask" rows={2} value={text} onChange={(e) => { setText(e.target.value); setSent(false); }} placeholder="Does it fit a 15 inch laptop?" className={cn("w-full resize-none rounded-md border border-border bg-background p-2 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} />
        <div className="flex items-center justify-between gap-2"><p role="status" className="text-xs text-muted-foreground">{sent ? "Question sent. Answers can take a day." : ""}</p><button type="submit" disabled={!text.trim()} className={cn("min-h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Post question</button></div>
      </form>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((q) => {
          const more = open.includes(q.id), shown = more ? q.answers : q.answers.slice(0, 1), hidden = q.answers.length - 1;
          return (
            <li key={q.id} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm font-semibold text-foreground"><span className="mr-2 rounded-[4px] border border-foreground px-1 text-[10px] uppercase">Q</span>{q.question}</p>
              <p className="mb-2 text-xs text-muted-foreground">{q.author}, {q.date}</p>
              {q.answers.length === 0 && <p className="text-sm text-muted-foreground">No answers yet.</p>}
              <ul className="flex flex-col gap-2">
                {shown.map((a) => (
                  <li key={a.id} className="border-l-2 border-border pl-3">
                    <p className="text-sm text-foreground"><span className="mr-2 rounded-[4px] bg-foreground px-1 text-[10px] uppercase text-background">A</span>{a.text}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">{a.official && <b className="rounded-[4px] border border-foreground px-1 font-medium text-foreground">Official</b>}<span>{a.author}, {a.date}</span>
                      <button type="button" aria-pressed={voted.includes(a.id)} onClick={() => { if (voted.includes(a.id)) return; setVoted([...voted, a.id]); onHelpful?.(a.id); }} className={cn("ml-auto min-h-9 rounded-md border border-border px-2 text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Helpful ({(a.helpful ?? 0) + (voted.includes(a.id) ? 1 : 0)})</button></p>
                  </li>
                ))}
              </ul>
              {hidden > 0 && <button type="button" aria-expanded={more} onClick={() => setOpen(more ? open.filter((x) => x !== q.id) : [...open, q.id])} className={cn("mt-2 min-h-10 rounded-md text-sm font-medium text-foreground underline underline-offset-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{more ? "Show fewer answers" : `Show ${hidden} more ${hidden === 1 ? "answer" : "answers"}`}</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
ProductQaThread.displayName = "ProductQaThread";

export { ProductQaThread };
