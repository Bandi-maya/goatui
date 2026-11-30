"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

export type ToastType = "default" | "success" | "error" | "loading";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  description?: string;
  /** Milliseconds before auto-dismiss. Defaults to the Toaster's duration (4000). 0 keeps it until dismissed. */
  duration?: number;
  action?: ToastAction;
}

export interface ToastPromiseMessages<T = unknown> {
  loading: string;
  success: string | ((result: T) => string);
  error: string | ((error: unknown) => string);
}

interface ToastRecord extends ToastOptions {
  id: number;
  title: string;
  type: ToastType;
}

/* ---------------------------------- store --------------------------------- */

type Listener = () => void;

let toasts: ToastRecord[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function addToast(title: string, type: ToastType, options: ToastOptions = {}): number {
  const id = nextId++;
  toasts = [...toasts, { id, title, type, ...options }];
  emit();
  return id;
}

/* ---------------------------------- API ----------------------------------- */

/** Imperative toast API. Mount one <Toaster /> near the app root, then call toast() anywhere. */
export function toast(title: string, options?: ToastOptions): number {
  return addToast(title, "default", options);
}

toast.success = (title: string, options?: ToastOptions) => addToast(title, "success", options);
toast.error = (title: string, options?: ToastOptions) => addToast(title, "error", options);
toast.loading = (title: string, options?: ToastOptions) => addToast(title, "loading", options);

toast.dismiss = (id?: number) => {
  toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
  emit();
};

toast.promise = async <T,>(promise: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T> => {
  const id = addToast(messages.loading, "loading", { duration: 0 });
  try {
    const result = await promise;
    toast.dismiss(id);
    addToast(
      typeof messages.success === "function" ? messages.success(result) : messages.success,
      "success"
    );
    return result;
  } catch (error) {
    toast.dismiss(id);
    addToast(typeof messages.error === "function" ? messages.error(error) : messages.error, "error");
    throw error;
  }
};

/* --------------------------------- viewport -------------------------------- */

export type ToastPosition =
  | "top-left"
  | "top-right"
  | "top-center"
  | "bottom-left"
  | "bottom-right"
  | "bottom-center";

const POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "left-4 top-4 items-start",
  "top-right": "right-4 top-4 items-end",
  "top-center": "left-1/2 top-4 -translate-x-1/2 items-center",
  "bottom-left": "bottom-4 left-4 items-start",
  "bottom-right": "bottom-4 right-4 items-end",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
};

function TypeIcon({ type }: { type: ToastType }) {
  if (type === "success") return <CheckIcon className="h-3.5 w-3.5 shrink-0 text-success" />;
  if (type === "error") return <XIcon className="h-3.5 w-3.5 shrink-0 text-destructive" />;
  if (type === "loading")
    return (
      <svg
        className="h-3.5 w-3.5 shrink-0 animate-spin text-muted-foreground"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
      </svg>
    );
  return null;
}

function ToastItem({ toast: record, defaultDuration }: { toast: ToastRecord; defaultDuration: number }) {
  const [entered, setEntered] = React.useState(false);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    const duration = record.duration ?? (record.type === "loading" ? 0 : defaultDuration);
    if (duration <= 0) return;
    const timer = setTimeout(() => toast.dismiss(record.id), duration);
    return () => clearTimeout(timer);
  }, [record.id, record.duration, record.type, defaultDuration]);

  return (
    <div
      role="status"
      data-toast-type={record.type}
      className={cn(
        "pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-2.5 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg transition-all duration-200",
        entered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      )}
    >
      <span className="mt-0.5 flex items-center">
        <TypeIcon type={record.type} />
      </span>
      <div className="flex-1 space-y-0.5">
        <p className="text-xs font-semibold leading-tight">{record.title}</p>
        {record.description ? (
          <p className="text-[11px] leading-snug text-muted-foreground">{record.description}</p>
        ) : null}
        {record.action ? (
          <button
            type="button"
            className="mt-1 cursor-pointer text-[11px] font-bold text-primary hover:underline"
            onClick={() => {
              record.action?.onClick();
              toast.dismiss(record.id);
            }}
          >
            {record.action.label}
          </button>
        ) : null}
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        className="cursor-pointer rounded-md p-0.5 opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => toast.dismiss(record.id)}
      >
        <XIcon className="h-3 w-3" />
      </button>
    </div>
  );
}

export interface ToasterProps {
  /** Where the stack appears. Default "bottom-right". */
  position?: ToastPosition;
  /** Default auto-dismiss time in ms. Default 4000. */
  duration?: number;
  className?: string;
}

export function Toaster({ position = "bottom-right", duration = 4000, className }: ToasterProps) {
  const current = React.useSyncExternalStore(
    subscribe,
    () => toasts,
    () => [] as ToastRecord[]
  );

  return (
    <div
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed z-[100] flex flex-col gap-2",
        POSITION_CLASSES[position],
        className
      )}
    >
      {current.map((record) => (
        <ToastItem key={record.id} toast={record} defaultDuration={duration} />
      ))}
    </div>
  );
}
