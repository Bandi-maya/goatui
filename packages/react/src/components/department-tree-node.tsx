"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgChevronDown, OgChevronRight, OgUsers } from "./org-extras-shared";

export interface DepartmentTreeNodeProps {
  name?: string;
  count?: number;
  depth?: number;
  defaultExpanded?: boolean;
  /** Children render inside the expanded region. */
  children?: React.ReactNode;
  onSelect?: () => void;
  selected?: boolean;
  className?: string;
}

const DepartmentTreeNode = React.forwardRef<HTMLDivElement, DepartmentTreeNodeProps>(
  (
    { name = "Engineering", count = 24, depth = 0, defaultExpanded = true, children, onSelect, selected = false, className },
    ref,
  ) => {
    const [expanded, setExpanded] = React.useState(defaultExpanded);
    const hasChildren = Boolean(children);

    return (
      <div ref={ref} role="treeitem" aria-expanded={hasChildren ? expanded : undefined} aria-selected={selected} className={cn(className)}>
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg px-2 py-1.5",
            selected ? "bg-accent" : "hover:bg-accent/60",
          )}
          style={{ paddingLeft: `${depth * 20 + 8}px` }}
        >
          {hasChildren ? (
            <button
              type="button"
              aria-label={expanded ? `Collapse ${name}` : `Expand ${name}`}
              onClick={() => setExpanded(!expanded)}
              className="shrink-0 rounded p-0.5 text-muted-foreground hover:text-foreground"
            >
              {expanded ? <OgChevronDown width={12} height={12} /> : <OgChevronRight width={12} height={12} />}
            </button>
          ) : (
            <span className="w-[18px] shrink-0" aria-hidden />
          )}
          <button type="button" onClick={onSelect} className="min-w-0 flex-1 truncate text-left text-sm text-foreground">
            {name}
          </button>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
            <OgUsers width={10} height={10} />
            {count}
          </span>
        </div>
        {hasChildren && expanded ? <div role="group">{children}</div> : null}
      </div>
    );
  },
);
DepartmentTreeNode.displayName = "DepartmentTreeNode";
export { DepartmentTreeNode };
