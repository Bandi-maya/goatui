import * as React from "react";
import { cn } from "../lib/utils";

export interface ThanksStat {
  label: string;
  value: string;
}
export interface SurveyThanksCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  message?: React.ReactNode;
  stats?: ThanksStat[];
  /** Buttons or links under the message. */
  actions?: React.ReactNode;
}

/** Completion card shown after a survey or form is sent. Announces itself politely and can show a few stats. */
const SurveyThanksCard = React.forwardRef<HTMLDivElement, SurveyThanksCardProps>(
  ({ title = "Thanks, you're done", message = "Your response was recorded.", stats, actions, className, ...props }, ref) => (
    <div ref={ref} role="status" className={cn("grid justify-items-center gap-3 rounded-lg border border-border bg-card px-6 py-8 text-center text-card-foreground", className)} {...props}>
      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-success/15 text-xl text-success">✓</span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {stats?.length ? (
        <dl className="mt-1 flex gap-6">
          {stats.map((s) => <div key={s.label} className="grid gap-0.5"><dd className="text-base font-semibold">{s.value}</dd><dt className="text-xs text-muted-foreground">{s.label}</dt></div>)}
        </dl>
      ) : null}
      {actions ? <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div> : null}
    </div>
  )
);
SurveyThanksCard.displayName = "SurveyThanksCard";
export { SurveyThanksCard };
