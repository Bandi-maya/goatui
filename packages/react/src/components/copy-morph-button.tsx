"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CopyMorphButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Text placed on the clipboard. */
  text: string;
  label?: string;
  copiedLabel?: string;
  /** Milliseconds before the button morphs back. */
  resetMs?: number;
}

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9.5 4.5v-1A1.5 1.5 0 0 0 8 2H4a1.5 1.5 0 0 0-1.5 1.5v4A1.5 1.5 0 0 0 4 9h1" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Copies text to the clipboard and morphs its icon and label to confirm. */
const CopyMorphButton = React.forwardRef<HTMLButtonElement, CopyMorphButtonProps>(
  ({ text, label = "Copy", copiedLabel = "Copied", resetMs = 1600, className, onClick, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => {
      if (timer.current) clearTimeout(timer.current);
    }, []);

    const copy = async (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch {
          /* clipboard unavailable; the button still confirms intent */
        }
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetMs);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-live="polite"
        className={cn(
          "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors duration-200",
          copied
            ? "border-primary/50 bg-primary/10 text-primary"
            : "border-border bg-card text-card-foreground hover:border-foreground/30",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onClick={copy}
        {...props}
      >
        <code className="max-w-[28ch] truncate">{text}</code>
        <span aria-hidden="true">{copied ? <CheckIcon /> : <CopyIcon />}</span>
        <span className="font-sans">{copied ? copiedLabel : label}</span>
      </button>
    );
  }
);
CopyMorphButton.displayName = "CopyMorphButton";

export { CopyMorphButton };
