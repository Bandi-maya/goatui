"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon, RefreshIcon } from "../lib/icons";

export interface MemoryPrompt {
  topic: string;
  question: string;
  photoHint?: string;
}

const DEFAULT_PROMPTS: MemoryPrompt[] = [
  {
    topic: "Childhood",
    question: "What games did you play in the lanes near your first house?",
    photoHint: "Add a photo from those years",
  },
  {
    topic: "Work",
    question: "Tell me about your first day at the railway office.",
    photoHint: "Add a photo from that day",
  },
  {
    topic: "Festivals",
    question: "What did Sankranti morning smell like when you were ten?",
  },
];

/** Reminiscence therapy: one gentle question at a time, with a slot for a photo from that day. */
export interface MemoryPromptCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPrompt"> {
  prompts?: MemoryPrompt[];
  onPrompt?: (prompt: MemoryPrompt, index: number) => void;
}

export const MemoryPromptCard = React.forwardRef<HTMLDivElement, MemoryPromptCardProps>(
  function MemoryPromptCard(
    { className, prompts = DEFAULT_PROMPTS, onPrompt, ...props },
    ref
  ) {
    const [index, setIndex] = React.useState(0);
    const prompt = prompts[index % prompts.length];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {prompt.topic}
          </span>
          <span className="text-xs tabular-nums text-muted-foreground">
            {(index % prompts.length) + 1}/{prompts.length}
          </span>
        </div>
        <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">
          {prompt.question}
        </p>
        {prompt.photoHint ? (
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-border bg-background px-3 py-3 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <PlusIcon className="h-3.5 w-3.5" /> {prompt.photoHint}
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => {
            const next = (index + 1) % prompts.length;
            setIndex(next);
            onPrompt?.(prompts[next], next);
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground"
        >
          <RefreshIcon className="h-3 w-3" /> Next prompt
        </button>
      </div>
    );
  }
);

export default MemoryPromptCard;
