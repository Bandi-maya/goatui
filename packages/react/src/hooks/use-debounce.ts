"use client";

import * as React from "react";

/** Returns value after it has stopped changing for delay ms. */
export function useDebounce<T>(value: T, delay = 300): T {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const id = setTimeout(() => setV(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return v;
}
