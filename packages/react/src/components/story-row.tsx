import * as React from "react";
import { cn } from "../lib/utils";
import { initialsOf } from "./social-utils";

export interface Story {
  id: string;
  name: string;
  avatarSrc?: string;
  seen?: boolean;
}

export interface StoryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  stories: readonly Story[];
  onOpen?: (id: string) => void;
  /** Adds a leading "Your story" tile with a plus. */
  onAdd?: () => void;
  addLabel?: string;
}

/** Horizontal row of story rings. Unseen stories have a primary ring, seen ones a muted ring. */
const StoryRow = React.forwardRef<HTMLDivElement, StoryRowProps>(({ stories, onOpen, onAdd, addLabel = "Your story", className, ...props }, ref) => (
  <div ref={ref} role="list" className={cn("flex gap-4 overflow-x-auto pb-1", className)} {...props}>
    {onAdd && (
      <div role="listitem" className="shrink-0">
        <button type="button" onClick={onAdd} className="flex w-16 cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex size-14 items-center justify-center rounded-full border-2 border-dashed border-border text-xl text-muted-foreground" aria-hidden>+</span>
          <span className="w-full truncate text-center text-[11px] text-muted-foreground">{addLabel}</span>
        </button>
      </div>
    )}
    {stories.map((s) => (
      <div key={s.id} role="listitem" className="shrink-0">
        <button
          type="button"
          onClick={() => onOpen?.(s.id)}
          aria-label={`${s.name}, ${s.seen ? "seen" : "new story"}`}
          className="flex w-16 cursor-pointer flex-col items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span data-seen={s.seen ? "true" : "false"} className={cn("rounded-full p-0.5", s.seen ? "bg-border" : "bg-primary")}>
            <span className="flex size-[52px] items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold text-muted-foreground ring-2 ring-background">
              {s.avatarSrc ? <img src={s.avatarSrc} alt="" className="size-full object-cover" /> : initialsOf(s.name)}
            </span>
          </span>
          <span aria-hidden className="w-full truncate text-center text-[11px] text-foreground">{s.name}</span>
        </button>
      </div>
    ))}
  </div>
));
StoryRow.displayName = "StoryRow";

export { StoryRow };
