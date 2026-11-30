"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SentenceChipBuilderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Prompt, for example Translate: I drink water. */
  prompt: string;
  /** Word bank, in any order. */
  words: readonly string[];
  /** The right sentence, as words in order. */
  answer: readonly string[];
  onCheck?: (correct: boolean, picked: string[]) => void;
}

const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A sentence builder. Tap words from the bank to move them onto the answer line, tap one on the line to send it back, then Check. The result is written (Correct, or Not quite, with the right sentence) and not shown by colour alone. */
const SentenceChipBuilder = React.forwardRef<HTMLDivElement, SentenceChipBuilderProps>(({ prompt, words, answer, onCheck, className, ...props }, ref) => {
  const [picked, setPicked] = React.useState<number[]>([]), [res, setRes] = React.useState<null | boolean>(null);
  const line = picked.map((i) => words[i]);
  const move = (i: number, add: boolean) => { setRes(null); setPicked((p) => (add ? [...p, i] : p.filter((x) => x !== i))); };
  const check = () => { const ok = line.length === answer.length && line.every((w, i) => w === answer[i]); setRes(ok); onCheck?.(ok, line); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{prompt}</p>
      <div aria-label="Your sentence" className="mt-2 flex min-h-14 flex-wrap items-center gap-2 border-b-2 border-foreground py-2">{picked.length === 0 && <span className="text-xs text-muted-foreground">Tap words below</span>}{picked.map((i) => <button key={i} type="button" onClick={() => move(i, false)} aria-label={`Remove ${words[i]}`} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", F)}>{words[i]}</button>)}</div>
      <div aria-label="Word bank" className="mt-3 flex flex-wrap gap-2">{words.map((w, i) => { const used = picked.includes(i); return <button key={i} type="button" disabled={used} onClick={() => move(i, true)} className={cn("min-h-10 rounded-md border-2 px-3 text-sm font-semibold", used ? "border-dashed border-muted-foreground text-transparent" : "border-foreground text-foreground", F)}>{w}</button>; })}</div>
      <div className="mt-3 flex items-center gap-3"><button type="button" disabled={picked.length === 0} onClick={check} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-4 text-sm font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", F)}>Check</button><p role="status" className="min-w-0 flex-1 text-sm font-semibold text-foreground">{res === true && "Correct"}{res === false && `Not quite. ${answer.join(" ")}`}</p></div>
    </div>
  );
});
SentenceChipBuilder.displayName = "SentenceChipBuilder";

export { SentenceChipBuilder };
