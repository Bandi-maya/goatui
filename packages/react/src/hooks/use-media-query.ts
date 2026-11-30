"use client";

import * as React from "react";

/** Tracks a CSS media query. Returns defaultValue on the server and in the first hydration render. */
export function useMediaQuery(query: string, defaultValue = false): boolean {
  const subscribe = React.useCallback(
    (cb: () => void) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    [query]
  );
  const get = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : defaultValue);
  return React.useSyncExternalStore(subscribe, get, () => defaultValue);
}
