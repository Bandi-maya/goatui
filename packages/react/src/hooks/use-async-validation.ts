"use client";

import * as React from "react";

export type ValidationStatus = "idle" | "validating" | "valid" | "invalid";

export interface UseAsyncValidationOptions {
  /** Wait after the last change, ms. Default 400. */
  delay?: number;
  /** Skip checking (status idle) while value is shorter than this. Default 1. */
  minLength?: number;
}

/** Runs an async check after typing stops. Returns status and the message from the validator. Only the newest check counts, so a slow old answer never overwrites a new one. The validator returns undefined or "" when valid, or an error message. */
export function useAsyncValidation(value: string, validator: (value: string, signal: AbortSignal) => Promise<string | undefined | void>, { delay = 400, minLength = 1 }: UseAsyncValidationOptions = {}): { status: ValidationStatus; message: string } {
  const [state, setState] = React.useState<{ status: ValidationStatus; message: string }>({ status: "idle", message: "" });
  const fn = React.useRef(validator);
  fn.current = validator;
  React.useEffect(() => {
    if (value.length < minLength) { setState({ status: "idle", message: "" }); return; }
    const ctl = new AbortController();
    setState({ status: "validating", message: "" });
    const id = setTimeout(async () => {
      try {
        const msg = await fn.current(value, ctl.signal);
        if (ctl.signal.aborted) return;
        setState(msg ? { status: "invalid", message: String(msg) } : { status: "valid", message: "" });
      } catch (e) {
        if (ctl.signal.aborted) return;
        setState({ status: "invalid", message: e instanceof Error ? e.message : "Could not check" });
      }
    }, delay);
    return () => { clearTimeout(id); ctl.abort(); };
  }, [value, delay, minLength]);
  return state;
}
