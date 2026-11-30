"use client";

import * as React from "react";

const EVENT = "goatui:local-storage";

/** State saved in localStorage as JSON. The first render uses initialValue (safe for server rendering), then the saved value loads. Syncs between tabs and between hooks with the same key. Storage errors are ignored. */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const [value, setValue] = React.useState<T>(initialValue);
  const initial = React.useRef(initialValue);
  const latest = React.useRef(value);
  latest.current = value;

  const read = React.useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initial.current : (JSON.parse(raw) as T);
    } catch {
      return initial.current;
    }
  }, [key]);

  React.useEffect(() => {
    setValue(read());
    const onChange = (e: Event) => {
      if (e instanceof StorageEvent) { if (e.key !== key && e.key !== null) return; }
      else if ((e as CustomEvent<string>).detail !== key) return;
      setValue(read());
    };
    window.addEventListener("storage", onChange);
    window.addEventListener(EVENT, onChange);
    return () => { window.removeEventListener("storage", onChange); window.removeEventListener(EVENT, onChange); };
  }, [key, read]);

  const set = React.useCallback((next: T | ((prev: T) => T)) => {
    const resolved = typeof next === "function" ? (next as (p: T) => T)(latest.current) : next;
    latest.current = resolved;
    setValue(resolved);
    try {
      window.localStorage.setItem(key, JSON.stringify(resolved));
      window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
    } catch { /* quota or private mode */ }
  }, [key]);

  const remove = React.useCallback(() => {
    latest.current = initial.current;
    setValue(initial.current);
    try {
      window.localStorage.removeItem(key);
      window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
    } catch { /* ignore */ }
  }, [key]);

  return [value, set, remove];
}
