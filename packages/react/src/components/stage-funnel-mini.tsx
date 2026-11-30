import * as React from "react";
import { cn } from "../lib/utils";

export interface FunnelStage { id: string; label: string; count: number }
export interface StageFunnelMiniProps extends React.HTMLAttributes<HTMLElement> {
  stages: FunnelStage[];
  /** Name of the deal set, used as the list label. */
  heading?: string;
}

/** A compact deal funnel. Each stage is a rounded bar sized against the first stage, with the share that moved on from the stage before it written between rows. */
const StageFunnelMini = React.forwardRef<HTMLElement, StageFunnelMiniProps>(({ stages, heading = "Deal stages", className, ...props }, ref) => {
  const top = Math.max(1, stages[0]?.count ?? 1);
  return (
    <section ref={ref} aria-label={heading} className={cn("w-[24rem] max-w-full", className)} {...props}>
      <ol className="m-0 list-none p-0">
        {stages.map((s, i) => {
          const prev = stages[i - 1];
          const conv = prev && prev.count > 0 ? Math.round((s.count / prev.count) * 100) : null;
          return (
            <li key={s.id} className="list-none">
              {conv !== null && <p className="m-0 py-1 pl-3 text-xs tabular-nums text-muted-foreground">{conv}% moved on</p>}
              <div className="flex items-center gap-3">
                <span className="w-20 shrink-0 truncate text-sm text-foreground">{s.label}</span>
                <div className="min-w-0 flex-1"><div className="flex h-8 min-w-[2rem] items-center justify-end rounded-full bg-foreground/85 px-3 text-xs font-semibold tabular-nums text-background" style={{ width: Math.max(12, (s.count / top) * 100) + "%", opacity: 1 - i * 0.12 }}>{s.count}</div></div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
});
StageFunnelMini.displayName = "StageFunnelMini";
export { StageFunnelMini };
