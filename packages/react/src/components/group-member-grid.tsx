import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";

export interface GroupMember {
  id: string;
  name: string;
  avatarSrc?: string;
  role?: "owner" | "admin" | "member";
  status?: "online" | "away" | "busy" | "offline";
}

export interface GroupMemberGridProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children" | "onSelect"> {
  members: readonly GroupMember[];
  columns?: 3 | 4 | 5;
  /** Show at most this many, then a "+N more" tile. */
  max?: number;
  onSelect?: (id: string) => void;
  onShowMore?: () => void;
}

const cols = { 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5" } as const;

/** Grid of member avatars with names and role badges. */
const GroupMemberGrid = React.forwardRef<HTMLUListElement, GroupMemberGridProps>(({ members, columns = 4, max, onSelect, onShowMore, className, ...props }, ref) => {
  const shown = max === undefined ? members : members.slice(0, max);
  const extra = members.length - shown.length;
  return (
    <ul ref={ref} className={cn("grid gap-3", cols[columns], className)} {...props}>
      {shown.map((m) => {
        const body = (
          <>
            <UserAvatar name={m.name} src={m.avatarSrc} status={m.status} size="lg" />
            <span className="w-full truncate text-center text-xs text-foreground">{m.name}</span>
            {m.role && m.role !== "member" && <span className="rounded-full bg-primary/10 px-1.5 text-[10px] font-medium capitalize text-primary">{m.role}</span>}
          </>
        );
        return (
          <li key={m.id} className="flex">
            {onSelect ? (
              <button type="button" onClick={() => onSelect(m.id)} className="flex min-h-20 w-full cursor-pointer flex-col items-center gap-1 rounded-xl p-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {body}
              </button>
            ) : (
              <div className="flex w-full flex-col items-center gap-1 p-2">{body}</div>
            )}
          </li>
        );
      })}
      {extra > 0 && (
        <li className="flex">
          <button type="button" onClick={onShowMore} className="flex min-h-20 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border p-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="text-base font-semibold tabular-nums">+{extra}</span>
            more
          </button>
        </li>
      )}
    </ul>
  );
});
GroupMemberGrid.displayName = "GroupMemberGrid";

export { GroupMemberGrid };
