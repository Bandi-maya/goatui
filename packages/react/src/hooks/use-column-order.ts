"use client";

import * as React from "react";
import { reorder } from "../lib/sortable-core";

export interface OrderedColumn { id: string; label: string; visible: boolean }

export interface UseColumnOrderReturn {
  columns: OrderedColumn[];
  /** Ids of visible columns, in order. Feed this to your table. */
  visibleIds: string[];
  move: (id: string, delta: -1 | 1) => void;
  setVisible: (id: string, visible: boolean) => void;
  reset: () => void;
}

/** Order and visibility for table columns. Keeps at least one column visible. */
export function useColumnOrder(initial: { id: string; label: string; visible?: boolean }[]): UseColumnOrderReturn {
  const start = React.useRef(initial.map((c) => ({ id: c.id, label: c.label, visible: c.visible !== false })));
  const [columns, setColumns] = React.useState<OrderedColumn[]>(start.current);
  const move = React.useCallback((id: string, delta: -1 | 1) => setColumns((cur) => {
    const i = cur.findIndex((c) => c.id === id);
    return i < 0 ? cur : reorder(cur, i, i + delta);
  }), []);
  const setVisible = React.useCallback((id: string, visible: boolean) => setColumns((cur) => {
    if (!visible && cur.filter((c) => c.visible).length <= 1) return cur;
    return cur.map((c) => (c.id === id ? { ...c, visible } : c));
  }), []);
  const reset = React.useCallback(() => setColumns(start.current), []);
  return { columns, visibleIds: columns.filter((c) => c.visible).map((c) => c.id), move, setVisible, reset };
}
