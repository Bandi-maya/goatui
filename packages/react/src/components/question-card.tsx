"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuestionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  excerpt?: string;
  votes: number;
  answers: number;
  views?: number;
  /** An accepted answer exists. */
  answered?: boolean;
  tags?: readonly string[];
  author: string;
  asked: string;
  onOpen?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A question in a list. Votes, answers and views sit in a stat column. An answered question gets a heavy border, a tick and the word Answered, an open one says Unanswered, so state never relies on colour. */
const QuestionCard = React.forwardRef<HTMLElement, QuestionCardProps>(({ title, excerpt, votes, answers, views, answered = false, tags = [], author, asked, onOpen, className, ...props }, ref) => (
  <article ref={ref} className={cn("flex w-full max-w-xl gap-3 rounded-md border bg-card p-3", answered ? "border-2 border-foreground" : "border-border", className)} {...props}>
    <dl className="flex w-16 shrink-0 flex-col gap-1 text-center text-xs text-muted-foreground">
      <div><dt className="sr-only">Votes</dt><dd className="text-base font-semibold tabular-nums text-foreground">{votes}<span className="block text-xs font-normal text-muted-foreground">votes</span></dd></div>
      <div className={cn("rounded-md border px-1 py-0.5", answered ? "border-foreground bg-foreground text-background" : "border-border")}><dt className="sr-only">Answers</dt><dd className="tabular-nums">{answers} <span>{answers === 1 ? "answer" : "answers"}</span></dd></div>
      {views !== undefined && <div><dt className="sr-only">Views</dt><dd className="tabular-nums">{views} views</dd></div>}
    </dl>
    <div className="min-w-0 flex-1">
      <h3 className="text-sm font-semibold text-foreground"><button type="button" onClick={onOpen} className={cn("rounded-md text-left underline-offset-2 hover:underline", focus)}>{title}</button></h3>
      {excerpt && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{excerpt}</p>}
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
          <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{answered ? <path d="M4 10.5l4 4 8-9" /> : <circle cx="10" cy="10" r="5.5" />}</svg>
          {answered ? "Answered" : "Unanswered"}
        </span>
        {tags.map((t) => <span key={t} className="rounded-md border border-border px-1.5 py-0.5 text-xs text-foreground">{t}</span>)}
        <span className="ml-auto text-xs text-muted-foreground">{author}, {asked}</span>
      </div>
    </div>
  </article>
));
QuestionCard.displayName = "QuestionCard";

export { QuestionCard };
