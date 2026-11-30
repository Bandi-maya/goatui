"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { highlightMatch } from "./discovery-shared";

export interface CommandResultItem {
  id: string;
  label: string;
  hint?: string;
  shortcut?: string;
}

export interface CommandResultGroupProps {
  heading?: string;
  items?: CommandResultItem[];
  query?: string;
  /** Currently highlighted item id (keyboard navigation state). */
  activeId?: string;
  onActiveChange?: (id: string) => void;
  onSelect?: (id: string) => void;
  className?: string;
}

const DEFAULT_ITEMS: CommandResultItem[] = [
  { id: "new", label: "New project", shortcut: "CMD+N" },
  { id: "open", label: "Open recent", hint: "Files" },
  { id: "settings", label: "Workspace settings", shortcut: "CMD+," },
];

const CommandResultGroup = React.forwardRef<HTMLDivElement, CommandResultGroupProps>(
  ({ heading = "Actions", items = DEFAULT_ITEMS, query = "", activeId, onActiveChange, onSelect, className }, ref) => (
    <div ref={ref} role="group" aria-label={heading} className={cn("py-1", className)}>
      <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{heading}</p>
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <div
            key={item.id}
            role="option"
            aria-selected={active}
            onMouseEnter={() => onActiveChange?.(item.id)}
            onClick={() => onSelect?.(item.id)}
            className={cn(
              "flex cursor-pointer items-center gap-3 px-3 py-1.5",
              active ? "bg-accent" : "hover:bg-accent/60",
            )}
          >
            <span className="min-w-0 flex-1 truncate text-sm text-foreground">{highlightMatch(item.label, query)}</span>
            {item.hint ? <span className="text-[11px] text-muted-foreground">{item.hint}</span> : null}
            {item.shortcut ? (
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{item.shortcut}</kbd>
            ) : null}
          </div>
        );
      })}
    </div>
  ),
);
CommandResultGroup.displayName = "CommandResultGroup";
export { CommandResultGroup };
