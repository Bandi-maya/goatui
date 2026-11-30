"use client";

import * as React from "react";

export type FormErrors<T> = Partial<Record<keyof T, string>>;

export interface UseFormStateOptions<T extends Record<string, unknown>> {
  initialValues: T;
  /** Return an error message per invalid field. Runs on every change. */
  validate?: (values: T) => FormErrors<T>;
  onSubmit?: (values: T) => void | Promise<void>;
}

export interface FieldProps {
  name: string;
  value: unknown;
  checked?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onBlur: () => void;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
}

export interface UseFormStateReturn<T extends Record<string, unknown>> {
  values: T;
  /** Every current error, visible or not. */
  errors: FormErrors<T>;
  /** Errors a user should see: the field was touched or a submit was tried. */
  visibleErrors: FormErrors<T>;
  touched: Partial<Record<keyof T, boolean>>;
  dirty: boolean;
  isValid: boolean;
  isSubmitting: boolean;
  submitCount: number;
  submitError: Error | null;
  setValue: <K extends keyof T>(name: K, value: T[K]) => void;
  setValues: (next: Partial<T>) => void;
  setTouched: (name: keyof T, touched?: boolean) => void;
  getFieldProps: (name: keyof T & string) => FieldProps;
  handleSubmit: (e?: { preventDefault?: () => void }) => Promise<void>;
  reset: (next?: T) => void;
}

/** Small form state: values, validation, touched, dirty and submit. Not a schema library. */
export function useFormState<T extends Record<string, unknown>>({ initialValues, validate, onSubmit }: UseFormStateOptions<T>): UseFormStateReturn<T> {
  const baseline = React.useRef(initialValues);
  const [values, setAll] = React.useState<T>(initialValues);
  const [touched, setTouchedMap] = React.useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setSubmitting] = React.useState(false);
  const [submitCount, setSubmitCount] = React.useState(0);
  const [submitError, setSubmitError] = React.useState<Error | null>(null);
  const validateRef = React.useRef(validate);
  validateRef.current = validate;
  const submitRef = React.useRef(onSubmit);
  submitRef.current = onSubmit;

  const errors = React.useMemo(() => {
    const raw: FormErrors<T> = validate ? validate(values) : {};
    const clean: FormErrors<T> = {};
    for (const k of Object.keys(raw) as (keyof T)[]) if (raw[k]) clean[k] = raw[k];
    return clean;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, validate]);

  const visibleErrors = React.useMemo(() => {
    const out: FormErrors<T> = {};
    for (const k of Object.keys(errors) as (keyof T)[]) if (touched[k] || submitCount > 0) out[k] = errors[k];
    return out;
  }, [errors, touched, submitCount]);

  const dirty = React.useMemo(() => {
    const b = baseline.current;
    const keys = new Set([...Object.keys(b), ...Object.keys(values)]);
    for (const k of keys) if (!Object.is(b[k], values[k])) return true;
    return false;
  }, [values]);

  const setValue = React.useCallback(<K extends keyof T>(name: K, value: T[K]) => setAll((v) => ({ ...v, [name]: value })), []);
  const setValues = React.useCallback((next: Partial<T>) => setAll((v) => ({ ...v, ...next })), []);
  const setTouched = React.useCallback((name: keyof T, t = true) => setTouchedMap((m) => ({ ...m, [name]: t })), []);

  const getFieldProps = (name: keyof T & string): FieldProps => {
    const v = values[name];
    const isBool = typeof v === "boolean";
    const invalid = Boolean(visibleErrors[name]);
    return {
      name,
      ...(isBool ? { checked: v as boolean, value: undefined } : { value: v ?? "" }),
      onChange: (e) => {
        const t = e.target as HTMLInputElement;
        setValue(name, (t.type === "checkbox" ? t.checked : t.value) as T[typeof name]);
      },
      onBlur: () => setTouched(name),
      ...(invalid ? { "aria-invalid": true as const, "aria-describedby": `${name}-error` } : {}),
    };
  };

  const handleSubmit = React.useCallback(async (e?: { preventDefault?: () => void }) => {
    e?.preventDefault?.();
    setSubmitCount((c) => c + 1);
    setSubmitError(null);
    const current = valuesRef.current;
    const errs: FormErrors<T> = validateRef.current ? validateRef.current(current) : {};
    if (Object.values(errs).some(Boolean)) return;
    setSubmitting(true);
    try {
      await submitRef.current?.(current);
    } catch (err) {
      setSubmitError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setSubmitting(false);
    }
  }, []);
  const valuesRef = React.useRef(values);
  valuesRef.current = values;

  const reset = React.useCallback((next?: T) => {
    if (next) baseline.current = next;
    setAll(next ?? baseline.current);
    setTouchedMap({});
    setSubmitCount(0);
    setSubmitError(null);
  }, []);

  return { values, errors, visibleErrors, touched, dirty, isValid: Object.keys(errors).length === 0, isSubmitting, submitCount, submitError, setValue, setValues, setTouched, getFieldProps, handleSubmit, reset };
}
