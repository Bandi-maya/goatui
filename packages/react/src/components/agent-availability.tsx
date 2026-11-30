import * as React from "react";
import { cn } from "../lib/utils";

export type AgentStatus = "online" | "busy" | "away" | "offline";
export interface SupportAgent { id: string; name: string; status: AgentStatus }
export interface AgentAvailabilityProps extends React.HTMLAttributes<HTMLDivElement> {
  agents: SupportAgent[];
  /** Line under the summary, such as "Usually replies in 5 minutes". */
  replyTime?: string;
}

const dot: Record<AgentStatus, string> = { online: "bg-emerald-500", busy: "bg-red-500", away: "bg-amber-400", offline: "bg-muted-foreground/50" };
const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** Who is around: avatar initials with a status dot, plus a sentence like "2 agents online". Status is also in each avatar's label, never colour alone. */
const AgentAvailability = React.forwardRef<HTMLDivElement, AgentAvailabilityProps>(({ agents, replyTime, className, ...props }, ref) => {
  const on = agents.filter((a) => a.status === "online").length;
  return (
    <div ref={ref} className={cn("inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-4", className)} {...props}>
      <ul className="m-0 flex list-none p-0">
        {agents.map((a) => (
          <li key={a.id} aria-label={a.name + ", " + a.status} className="relative -ml-1.5 first:ml-0">
            <span aria-hidden className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-card bg-muted text-xs font-semibold text-foreground">{initials(a.name)}</span>
            <span aria-hidden className={cn("absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card", dot[a.status])} />
          </li>
        ))}
      </ul>
      <span className="min-w-0"><span className="block text-sm font-medium text-foreground">{on ? on + (on === 1 ? " agent" : " agents") + " online" : "No agents online"}</span>{replyTime && <span className="block text-xs text-muted-foreground">{replyTime}</span>}</span>
    </div>
  );
});
AgentAvailability.displayName = "AgentAvailability";
export { AgentAvailability };
