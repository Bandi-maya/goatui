"use client";

import * as React from "react";
import { applyMask } from "../components/formatted-input";

export interface UseInputMaskOptions {
  defaultValue?: string;
  onChange?: (raw: string, formatted: string) => void;
}

export interface UseInputMaskReturn {
  /** Formatted text, such as "(555) 123-4567". */
  value: string;
  /** Only the characters the user typed that fit the mask. */
  raw: string;
  /** True when every # and A slot is filled. */
  complete: boolean;
  setRaw: (raw: string) => void;
  /** Spread on an input. */
  inputProps: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; inputMode: "numeric" | "text"; placeholder: string; maxLength: number };
}

/** Mask logic as a hook, for your own input. # is a digit, A is a letter, anything else is a fixed character. Uses the same applyMask as FormattedInput. */
export function useInputMask(mask: string, { defaultValue = "", onChange }: UseInputMaskOptions = {}): UseInputMaskReturn {
  const [state, setState] = React.useState(() => applyMask(defaultValue, mask));
  const cb = React.useRef(onChange);
  cb.current = onChange;
  const slots = React.useMemo(() => Array.from(mask).filter((c) => c === "#" || c === "A").length, [mask]);
  const setRaw = React.useCallback((raw: string) => {
    const r = applyMask(raw, mask);
    setState(r);
    cb.current?.(r.raw, r.formatted);
  }, [mask]);
  React.useEffect(() => { setState((s) => applyMask(s.raw, mask)); }, [mask]);
  return {
    value: state.formatted,
    raw: state.raw,
    complete: state.raw.length === slots,
    setRaw,
    inputProps: {
      value: state.formatted,
      onChange: (e) => setRaw(e.target.value),
      inputMode: mask.includes("A") ? "text" : "numeric",
      placeholder: mask.replace(/#/g, "0").replace(/A/g, "X"),
      maxLength: mask.length,
    },
  };
}
