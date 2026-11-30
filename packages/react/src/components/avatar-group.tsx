import * as React from "react";
import { cn } from "../lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

export interface AvatarGroupPerson {
  name: string;
  src?: string;
}

export interface AvatarGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  people: readonly AvatarGroupPerson[];
  /** People shown before collapsing the rest into +N. */
  max?: number;
}

const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

/** Overlapping avatars with a +N overflow chip. */
const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(({ people, max = 4, className, ...props }, ref) => {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div ref={ref} role="group" className={cn("flex items-center -space-x-2", className)} {...props}>
      {shown.map((p) => (
        <Avatar key={p.name} title={p.name} className="size-8 ring-2 ring-background">
          {p.src && <AvatarImage src={p.src} alt={p.name} />}
          <AvatarFallback aria-label={p.name}>{initials(p.name)}</AvatarFallback>
        </Avatar>
      ))}
      {extra > 0 && (
        <span className="z-0 flex size-8 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground ring-2 ring-background">+{extra}</span>
      )}
    </div>
  );
});
AvatarGroup.displayName = "AvatarGroup";

export { AvatarGroup };
