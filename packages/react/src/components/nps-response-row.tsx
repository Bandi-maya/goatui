import * as React from "react";
import { cn } from "../lib/utils";

export interface NpsResponseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 0 to 10 */
  score: number;
  person: string;
  account?: string;
  comment?: string;
  date?: string;
}

function group(s: number) {
  return s >= 9 ? { w: "Promoter", c: "bg-emerald-500 text-white" } : s >= 7 ? { w: "Passive", c: "bg-amber-400 text-black" } : { w: "Detractor", c: "bg-red-500 text-white" };
}

/** One survey answer: the 0 to 10 score in a round badge, its group (Promoter, Passive or Detractor), who said it and their comment. */
const NpsResponseRow = React.forwardRef<HTMLDivElement, NpsResponseRowProps>(({ score, person, account, comment, date, className, ...props }, ref) => {
  const s = Math.max(0, Math.min(10, Math.round(score)));
  const g = group(s);
  return (
    <div ref={ref} className={cn("flex w-[30rem] max-w-full items-start gap-3", className)} {...props}>
      <span className={cn("inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold tabular-nums", g.c)}><span className="sr-only">Score </span>{s}</span>
      <div className="min-w-0 flex-1">
        <p className="m-0 text-sm text-foreground"><span className="font-medium">{person}</span>{account && <span className="text-muted-foreground"> · {account}</span>}</p>
        <p className="m-0 text-xs text-muted-foreground">{g.w}{date && <> · {date}</>}</p>
        {comment && <p className="m-0 mt-1.5 text-sm leading-relaxed text-foreground">{comment}</p>}
      </div>
    </div>
  );
});
NpsResponseRow.displayName = "NpsResponseRow";
export { NpsResponseRow };
