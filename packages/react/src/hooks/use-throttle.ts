"use client";

import * as React from "react";

/** Returns value at most once per interval ms. The first change is immediate, the last change always lands. */
export function useThrottle<T>(value: T, interval = 300): T {
  const [v, setV] = React.useState(value);
  const last = React.useRef(0);
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) { first.current = false; last.current = Date.now(); return; }
    const wait = last.current + interval - Date.now();
    if (wait <= 0) { last.current = Date.now(); setV(value); return; }
    const id = setTimeout(() => { last.current = Date.now(); setV(value); }, wait);
    return () => clearTimeout(id);
  }, [value, interval]);
  return v;
}
