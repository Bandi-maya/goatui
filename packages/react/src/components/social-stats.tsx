import * as React from "react";
import { cn } from "../lib/utils";
import { formatCount } from "./social-utils";

export interface SocialStat {
  label: string;
  value: number;
  /** Makes the stat a link, e.g. to the followers page. */
  href?: string;
}

export interface SocialStatsProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  stats: readonly SocialStat[];
  locale?: string;
}

/** Posts, followers, following. Counts are compacted (1.2K) and the full number is the tooltip. */
const SocialStats = React.forwardRef<HTMLDListElement, SocialStatsProps>(({ stats, locale, className, ...props }, ref) => (
  <dl ref={ref} className={cn("flex gap-6 text-sm", className)} {...props}>
    {stats.map((s) => {
      const inner = (
        <>
          <dd className="font-semibold tabular-nums text-foreground" title={s.value.toLocaleString(locale)}>{formatCount(s.value, locale)}</dd>
          <dt className="text-xs text-muted-foreground">{s.label}</dt>
        </>
      );
      return (
        <div key={s.label} className="flex flex-col-reverse">
          {s.href ? (
            <a href={s.href} className="flex min-h-8 flex-col-reverse rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{inner}</a>
          ) : (
            inner
          )}
        </div>
      );
    })}
  </dl>
));
SocialStats.displayName = "SocialStats";

export { SocialStats };
