"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

export interface TreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: readonly TreeNode[];
  disabled?: boolean;
}

export interface TreeMenuProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  nodes: readonly TreeNode[];
  selected?: string;
  defaultSelected?: string;
  onSelect?: (id: string, node: TreeNode) => void;
  expanded?: readonly string[];
  defaultExpanded?: readonly string[];
  onExpandedChange?: (ids: string[]) => void;
  label?: string;
}

/** A nested navigation tree with the ARIA tree pattern: Up/Down move, Right opens, Left closes, Enter selects. */
const TreeMenu = React.forwardRef<HTMLUListElement, TreeMenuProps>(
  ({ nodes, selected, defaultSelected, onSelect, expanded, defaultExpanded = [], onExpandedChange, label = "Navigation", className, onKeyDown, ...props }, ref) => {
    const [selInner, setSel] = React.useState(defaultSelected);
    const sel = selected ?? selInner;
    const [exInner, setEx] = React.useState<readonly string[]>(defaultExpanded);
    const ex = expanded ?? exInner;
    const root = React.useRef<HTMLUListElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLUListElement);
    const toggle = (id: string, open: boolean) => {
      const next = open ? [...ex.filter((x) => x !== id), id] : ex.filter((x) => x !== id);
      if (expanded === undefined) setEx(next);
      onExpandedChange?.(next);
    };
    const items = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[role="treeitem"] > [data-row]:not([aria-disabled="true"])') ?? []);
    const find = (id: string): TreeNode | undefined => {
      const walk = (l: readonly TreeNode[]): TreeNode | undefined => {
        for (const n of l) {
          if (n.id === id) return n;
          const c = n.children && walk(n.children);
          if (c) return c;
        }
      };
      return walk(nodes);
    };
    const keys = (e: React.KeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(e);
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
      if (!row) return;
      const list = items();
      const i = list.indexOf(row);
      const node = find(row.dataset.id ?? "");
      const open = row.getAttribute("data-expanded") === "true";
      let to: HTMLElement | undefined;
      if (e.key === "ArrowDown") to = list[Math.min(i + 1, list.length - 1)];
      else if (e.key === "ArrowUp") to = list[Math.max(i - 1, 0)];
      else if (e.key === "Home") to = list[0];
      else if (e.key === "End") to = list[list.length - 1];
      else if (e.key === "ArrowRight" && node?.children?.length) {
        if (!open) toggle(node.id, true);
        else to = list[i + 1];
      } else if (e.key === "ArrowLeft") {
        if (open && node) toggle(node.id, false);
        else to = row.parentElement?.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.querySelector<HTMLElement>(":scope > [data-row]") ?? undefined;
      }
      if (to) {
        e.preventDefault();
        to.focus();
      } else if (["ArrowRight", "ArrowLeft"].includes(e.key)) e.preventDefault();
    };
    const firstTab = sel ?? nodes[0]?.id;
    const render = (list: readonly TreeNode[], depth: number): React.ReactNode =>
      list.map((n) => {
        const has = !!n.children?.length;
        const open = has && ex.includes(n.id);
        return (
          <li key={n.id} role="treeitem" aria-expanded={has ? open : undefined} aria-selected={sel === n.id} aria-level={depth + 1}>
            <div
              data-row
              data-id={n.id}
              data-expanded={has ? open : undefined}
              aria-disabled={n.disabled || undefined}
              tabIndex={firstTab === n.id ? 0 : -1}
              onClick={() => {
                if (n.disabled) return;
                if (has) toggle(n.id, !open);
                if (selected === undefined) setSel(n.id);
                onSelect?.(n.id, n);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  (e.currentTarget as HTMLElement).click();
                }
              }}
              style={{ paddingLeft: 8 + depth * 16 }}
              className={cn("flex min-h-9 cursor-pointer items-center gap-2 rounded-md pr-2 text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring", sel === n.id && "bg-muted font-medium", n.disabled && "pointer-events-none opacity-50")}
            >
              <span className="grid size-4 place-items-center text-muted-foreground" aria-hidden>
                {has ? <Chevron dir={open ? "down" : "right"} size={14} /> : n.icon}
              </span>
              {has && n.icon && <span aria-hidden>{n.icon}</span>}
              {n.label}
            </div>
            {open && <ul role="group">{render(n.children!, depth + 1)}</ul>}
          </li>
        );
      });
    return (
      <ul ref={root} role="tree" aria-label={label} onKeyDown={keys} className={cn("space-y-0.5", className)} {...props}>
        {render(nodes, 0)}
      </ul>
    );
  }
);
TreeMenu.displayName = "TreeMenu";

export { TreeMenu };
