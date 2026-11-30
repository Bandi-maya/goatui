"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface CounterTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange" | "maxLength"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Hard character limit. */
  maxLength: number;
  /** Counter turns to a warning at this many characters left. */
  warnAt?: number;
  label?: string;
  /** Wrapper class. `className` goes on the textarea. */
  wrapperClassName?: string;
}

/** A labelled textarea with a "N characters left" line that turns to a warning near the limit. */
const CounterTextarea = React.forwardRef<HTMLTextAreaElement, CounterTextareaProps>(
  ({ value, defaultValue = "", onValueChange, maxLength, warnAt = 20, label, wrapperClassName, className, id, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const text = value ?? inner;
    const left = maxLength - text.length;
    const auto = React.useId();
    const tid = id ?? auto;
    return (
      <div className={cn("w-full", wrapperClassName)}>
        {label && <label htmlFor={tid} className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>}
        <textarea
          ref={ref}
          id={tid}
          value={text}
          maxLength={maxLength}
          aria-describedby={`${tid}-count`}
          onChange={(e) => { if (value === undefined) setInner(e.target.value); onValueChange?.(e.target.value); }}
          className={cn("min-h-24 w-full resize-none rounded-xl border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50", ring, left <= 0 && "border-destructive", className)}
          {...props}
        />
        <p id={`${tid}-count`} aria-live="polite" className={cn("mt-1 text-xs tabular-nums", left <= warnAt ? "text-destructive" : "text-muted-foreground")}>{left} characters left</p>
      </div>
    );
  }
);
CounterTextarea.displayName = "CounterTextarea";

export interface ComposeBoxProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange" | "maxLength" | "rows"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the trimmed text on Enter or the send button. The box clears afterwards. */
  onSend?: (text: string) => void;
  maxLength?: number;
  /** Tallest the box grows, in px, before it scrolls. */
  maxHeight?: number;
  sendLabel?: string;
  /** Wrapper class. `className` goes on the textarea. */
  wrapperClassName?: string;
}

/** A chat-style input: grows with the text, Enter sends, Shift+Enter adds a line, and a ring shows how much of the limit is used. */
const ComposeBox = React.forwardRef<HTMLTextAreaElement, ComposeBoxProps>(
  ({ value, defaultValue = "", onValueChange, onSend, onKeyDown, maxLength = 280, maxHeight = 130, sendLabel = "Send", wrapperClassName, className, placeholder = "Write a message", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const text = value ?? inner;
    const inputRef = React.useRef<HTMLTextAreaElement | null>(null);
    const setRefs = (el: HTMLTextAreaElement | null) => {
      inputRef.current = el;
      if (typeof ref === "function") ref(el); else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = el;
    };
    const set = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v); };
    React.useLayoutEffect(() => {
      const el = inputRef.current;
      if (el) { el.style.height = "0px"; el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`; }
    }, [text, maxHeight]);
    const left = maxLength - text.length;
    const C = 2 * Math.PI * 9;
    const send = () => {
      const t = text.trim();
      if (!t) return;
      onSend?.(t);
      set("");
      inputRef.current?.focus();
    };
    return (
      <div className={cn("flex w-full items-end gap-2", wrapperClassName)}>
        <div className="relative flex-1">
          <textarea
            ref={setRefs}
            rows={1}
            value={text}
            maxLength={maxLength}
            placeholder={placeholder}
            aria-label={props["aria-label"] ?? placeholder}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } onKeyDown?.(e); }}
            className={cn("block min-h-11 w-full resize-none rounded-2xl border border-input bg-background py-2.5 pl-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50", ring, className)}
            {...props}
          />
          <svg className="pointer-events-none absolute bottom-3 right-3 -rotate-90" width="22" height="22" viewBox="0 0 22 22" aria-hidden>
            <circle cx="11" cy="11" r="9" fill="none" strokeWidth="2.2" className="stroke-muted" />
            <circle cx="11" cy="11" r="9" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - text.length / maxLength)} className={cn("transition-[stroke-dashoffset] duration-150", left <= 20 ? "stroke-destructive" : "stroke-primary")} />
          </svg>
        </div>
        <button type="button" aria-label={sendLabel} disabled={!text.trim()} onClick={send} className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-100 active:scale-[0.97] disabled:opacity-40", ring)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <span className="sr-only" role="status">{left <= 20 ? `${left} characters left` : ""}</span>
      </div>
    );
  }
);
ComposeBox.displayName = "ComposeBox";

export { CounterTextarea, ComposeBox };
