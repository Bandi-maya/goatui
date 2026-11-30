"use client";

import * as React from "react";

export interface UseUndoRedoReturn<T> {
  state: T;
  set: (value: T | ((prev: T) => T)) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  /** Clear history and set a new present. Defaults to the initial value. */
  reset: (value?: T) => void;
}

interface H<T> { past: T[]; present: T; future: T[] }

/** State with undo and redo. Setting the same value (Object.is) adds no history. History is capped by limit, oldest dropped first. */
export function useUndoRedo<T>(initial: T, limit = 100): UseUndoRedoReturn<T> {
  const first = React.useRef(initial);
  const [h, setH] = React.useState<H<T>>({ past: [], present: initial, future: [] });
  const set = React.useCallback((value: T | ((prev: T) => T)) => {
    setH((cur) => {
      const next = typeof value === "function" ? (value as (p: T) => T)(cur.present) : value;
      if (Object.is(next, cur.present)) return cur;
      const past = [...cur.past, cur.present];
      return { past: past.length > limit ? past.slice(past.length - limit) : past, present: next, future: [] };
    });
  }, [limit]);
  const undo = React.useCallback(() => setH((c) => (c.past.length ? { past: c.past.slice(0, -1), present: c.past[c.past.length - 1], future: [c.present, ...c.future] } : c)), []);
  const redo = React.useCallback(() => setH((c) => (c.future.length ? { past: [...c.past, c.present], present: c.future[0], future: c.future.slice(1) } : c)), []);
  const reset = React.useCallback((value?: T) => setH({ past: [], present: value === undefined ? first.current : value, future: [] }), []);
  return { state: h.present, set, undo, redo, canUndo: h.past.length > 0, canRedo: h.future.length > 0, reset };
}
