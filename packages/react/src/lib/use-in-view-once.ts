"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Observes an element once and reports true after it first enters the
 * viewport. Falls back to true when IntersectionObserver is unavailable
 * (SSR, tests, old browsers), so content is never stuck hidden.
 */
export function useInViewOnce<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return { ref, seen };
}

/** Assigns a value to a forwarded ref (callback or object). */
export function assignRef<T>(ref: React.ForwardedRef<T>, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}
