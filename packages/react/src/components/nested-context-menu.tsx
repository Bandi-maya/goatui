"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OvChevronRight } from "./overlays-shared";

export interface ContextMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  children?: ContextMenuItem[];
}

export interface NestedContextMenuProps {
  items?: ContextMenuItem[];
  onSelect?: (id: string) => void;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

const DEFAULT_ITEMS: ContextMenuItem[] = [
  { id: "open", label: "Open" },
  { id: "rename", label: "Rename", shortcut: "F2" },
  {
    id: "share",
    label: "Share",
    children: [
      { id: "share-link", label: "Copy link" },
      { id: "share-email", label: "Email" },
      { id: "share-more", label: "More", children: [{ id: "share-print", label: "Print" }] },
    ],
  },
  { id: "delete", label: "Delete", danger: true, shortcut: "Del" },
];

interface MenuListProps {
  items: ContextMenuItem[];
  onSelect?: (id: string) => void;
  depth: number;
}

function MenuList({ items, onSelect, depth }: MenuListProps) {
  const [openSub, setOpenSub] = React.useState<string | null>(null);
  return (
    <ul role="menu" data-depth={depth} className="min-w-44 py-1">
      {items.map((item) => (
        <li key={item.id} className="relative" onMouseEnter={() => setOpenSub(item.children ? item.id : null)}>
          <button
            type="button"
            role="menuitem"
            disabled={item.disabled}
            aria-haspopup={item.children ? "menu" : undefined}
            aria-expanded={item.children ? openSub === item.id : undefined}
            onClick={() => {
              if (item.children) setOpenSub(openSub === item.id ? null : item.id);
              else onSelect?.(item.id);
            }}
            className={cn(
              "flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-sm",
              item.danger ? "text-destructive" : "text-popover-foreground",
              item.disabled ? "cursor-not-allowed opacity-40" : "hover:bg-accent",
            )}
          >
            <span className="flex items-center gap-1.5">
              {item.label}
              {item.children ? <OvChevronRight width={12} height={12} /> : null}
            </span>
            {item.shortcut ? <span className="text-[10px] text-muted-foreground">{item.shortcut}</span> : null}
          </button>
          {item.children && openSub === item.id ? (
            <div className="absolute left-full top-0 z-10 rounded-md border border-border bg-popover shadow-xl">
              <MenuList items={item.children} onSelect={onSelect} depth={depth + 1} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

const NestedContextMenu = React.forwardRef<HTMLDivElement, NestedContextMenuProps>(
  ({ items = DEFAULT_ITEMS, onSelect, label = "Context menu", className, children }, ref) => {
    const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
    const rootRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!pos) return;
      const close = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setPos(null);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPos(null);
      document.addEventListener("mousedown", close);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", close);
        document.removeEventListener("keydown", onKey);
      };
    }, [pos]);

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative", className)}
        onContextMenu={(e) => {
          e.preventDefault();
          setPos({ x: e.clientX, y: e.clientY });
        }}
      >
        <div className="rounded-lg border border-dashed border-border bg-muted/40 p-6 text-center text-xs text-muted-foreground">
          {children ?? "Right-click here"}
        </div>
        {pos ? (
          <div
            role="presentation"
            aria-label={label}
            className="fixed z-50 rounded-md border border-border bg-popover shadow-xl"
            style={{ top: pos.y, left: pos.x }}
          >
            <MenuList items={items} onSelect={(id) => { onSelect?.(id); setPos(null); }} depth={0} />
          </div>
        ) : null}
      </div>
    );
  },
);
NestedContextMenu.displayName = "NestedContextMenu";
export { NestedContextMenu };
