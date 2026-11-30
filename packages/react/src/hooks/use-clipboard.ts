"use client";

import * as React from "react";

export interface UseClipboardReturn {
  copy: (text: string) => Promise<boolean>;
  /** True for `timeout` ms after a successful copy. */
  copied: boolean;
  error: Error | null;
  reset: () => void;
}

/** Copy text to the clipboard. Resolves false (and sets error) when the browser refuses or has no clipboard. */
export function useClipboard(timeout = 2000): UseClipboardReturn {
  const [copied, setCopied] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const reset = React.useCallback(() => { clearTimeout(timer.current); setCopied(false); setError(null); }, []);
  const copy = React.useCallback(async (text: string) => {
    clearTimeout(timer.current);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) throw new Error("Clipboard not available");
      await navigator.clipboard.writeText(text);
      setError(null);
      setCopied(true);
      if (timeout > 0) timer.current = setTimeout(() => setCopied(false), timeout);
      return true;
    } catch (e) {
      setCopied(false);
      setError(e instanceof Error ? e : new Error(String(e)));
      return false;
    }
  }, [timeout]);
  return { copy, copied, error, reset };
}
