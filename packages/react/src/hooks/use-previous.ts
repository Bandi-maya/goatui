"use client";

import * as React from "react";

/** The value from the previous render. undefined on the first render. */
export function usePrevious<T>(value: T): T | undefined {
  const ref = React.useRef<T | undefined>(undefined);
  const prev = ref.current;
  React.useEffect(() => { ref.current = value; });
  return prev;
}
