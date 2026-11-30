"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DragReorderItem {
  title: string;
  meta: string;
}

export interface DragReorderListProps extends React.ComponentPropsWithoutRef<"ul"> {
  items?: DragReorderItem[];
  onReorder?: (items: DragReorderItem[]) => void;
}

/** Drag rows to reorder them. */
const DragReorderList = React.forwardRef<HTMLUListElement, DragReorderListProps>(
  (
    {
      items = [
        { title: "Research", meta: "Skim the brief, list the open questions" },
        { title: "Wireframe", meta: "Three layouts, one honest opinion" },
        { title: "Build", meta: "Tokens first, polish last" },
        { title: "Ship", meta: "Paste, preview, publish" },
      ],
      onReorder,
      className,
      ...props
    },
    ref
  ) => {
    const [order, setOrder] = React.useState<number[]>(() => items.map((_, i) => i));
    const [drag, setDrag] = React.useState<{ pos: number; dy: number; over: number } | null>(null);
    const listRef = React.useRef<HTMLUListElement | null>(null);
    const strideRef = React.useRef(60);
    const startYRef = React.useRef(0);

    const measure = () => {
      const list = listRef.current;
      if (!list) return 60;
      const rows = list.querySelectorAll<HTMLElement>("[data-drl-row]");
      if (rows.length >= 2) return rows[1].offsetTop - rows[0].offsetTop;
      if (rows.length === 1) return rows[0].offsetHeight + 8;
      return 60;
    };

    const onPointerDown = (pos: number) => (e: React.PointerEvent<HTMLLIElement>) => {
      if (drag) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      strideRef.current = measure();
      startYRef.current = e.clientY;
      setDrag({ pos, dy: 0, over: pos });
    };
    const onPointerMove = (e: React.PointerEvent<HTMLLIElement>) => {
      setDrag((cur) => {
        if (!cur) return cur;
        const stride = strideRef.current || 60;
        const minDy = -cur.pos * stride - stride * 0.35;
        const maxDy = (order.length - 1 - cur.pos) * stride + stride * 0.35;
        const dy = Math.min(Math.max(e.clientY - startYRef.current, minDy), maxDy);
        const over = Math.min(Math.max(cur.pos + Math.round(dy / stride), 0), order.length - 1);
        return { ...cur, dy, over };
      });
    };
    const endDrag = () => {
      if (!drag) return;
      const { pos, over } = drag;
      if (over !== pos) {
        const next = [...order];
        const [moved] = next.splice(pos, 1);
        next.splice(over, 0, moved);
        setOrder(next);
        onReorder?.(next.map((i) => items[i]));
      }
      setDrag(null);
    };

    const stride = strideRef.current;
    return (
      <ul
        ref={(node) => {
          listRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("flex w-full flex-col gap-2 rounded-md border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        {order.map((itemIdx, pos) => {
          const it = items[itemIdx];
          const isDrag = drag?.pos === pos;
          let ty = 0;
          if (drag) {
            if (isDrag) ty = drag.dy;
            else if (drag.pos < pos && pos <= drag.over) ty = -stride;
            else if (drag.over <= pos && pos < drag.pos) ty = stride;
          }
          return (
            <li
              key={it.title}
              data-drl-row
              className={cn(
                "flex cursor-grab touch-none select-none items-center gap-3 rounded-md border border-border bg-muted/50 px-3 py-2.5 transition-shadow active:cursor-grabbing",
                isDrag && "z-10 shadow-md"
              )}
              style={{ transform: ty ? `translateY(${ty}px)` : undefined }}
              onPointerDown={onPointerDown(pos)}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              <span className="w-6 shrink-0 text-[11px] font-bold tabular-nums text-muted-foreground">{String(pos + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-foreground">{it.title}</span>
                <span className="block truncate text-[10px] text-muted-foreground">{it.meta}</span>
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="shrink-0 text-muted-foreground">
                {[3, 7, 11].map((yy) => [4.5, 9.5].map((x) => <circle key={`${x}-${yy}`} cx={x} cy={yy} r="1.3" fill="currentColor" />))}
              </svg>
            </li>
          );
        })}
      </ul>
    );
  }
);
DragReorderList.displayName = "DragReorderList";

export { DragReorderList };
