"use client";

import * as React from "react";
import { moveGroupNear, reorder, shiftGroup } from "../lib/sortable-core";

export interface UseSortableListReturn<T> {
  items: T[];
  setItems: React.Dispatch<React.SetStateAction<T[]>>;
  /** Move one item to an index (clamped). */
  move: (id: string, toIndex: number) => void;
  moveUp: (id: string) => void;
  moveDown: (id: string) => void;
  /** Shift several items one step, keeping their order. */
  shiftMany: (ids: string[], delta: -1 | 1) => void;
  /** Put several items before or after a target item. */
  moveManyNear: (ids: string[], targetId: string, after?: boolean) => void;
  /** Text for a live region, describing the last change. */
  announcement: string;
}

/** List state with reorder helpers and a live-region message. Use with SortableList, or with your own markup. */
export function useSortableList<T>(initial: T[], getId: (item: T) => string, describe: (item: T) => string = (i) => getId(i)): UseSortableListReturn<T> {
  const [items, setItems] = React.useState<T[]>(initial);
  const [announcement, setAnnouncement] = React.useState("");
  const idOf = React.useRef(getId); idOf.current = getId;
  const say = React.useRef(describe); say.current = describe;
  const tell = (list: T[], id: string) => {
    const i = list.findIndex((x) => idOf.current(x) === id);
    if (i >= 0) setAnnouncement(`${say.current(list[i])} moved to position ${i + 1} of ${list.length}`);
  };
  const move = React.useCallback((id: string, toIndex: number) => {
    setItems((cur) => {
      const from = cur.findIndex((x) => idOf.current(x) === id);
      const next = reorder(cur, from, toIndex);
      if (from >= 0) tell(next, id);
      return next;
    });
  }, []);
  const step = React.useCallback((id: string, d: number) => {
    setItems((cur) => {
      const from = cur.findIndex((x) => idOf.current(x) === id);
      const next = reorder(cur, from, from + d);
      if (from >= 0 && next !== cur) tell(next, id);
      return next;
    });
  }, []);
  const moveUp = React.useCallback((id: string) => step(id, -1), [step]);
  const moveDown = React.useCallback((id: string) => step(id, 1), [step]);
  const shiftMany = React.useCallback((ids: string[], d: -1 | 1) => setItems((cur) => shiftGroup(cur, ids, d, idOf.current)), []);
  const moveManyNear = React.useCallback((ids: string[], targetId: string, after = false) => setItems((cur) => moveGroupNear(cur, ids, targetId, after, idOf.current)), []);
  return { items, setItems, move, moveUp, moveDown, shiftMany, moveManyNear, announcement };
}
