import * as React from "react";

/** Controlled/uncontrolled state in one hook. Returns the value and a setter that notifies `onChange` when the value changes. */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (next: T) => {
      if (value === undefined) setInner(next);
      if (!Object.is(next, current)) onChange?.(next);
    },
    [value, current, onChange]
  );
  return [current, set] as const;
}
