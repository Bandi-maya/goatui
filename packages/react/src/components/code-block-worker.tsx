"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-3.5", className)} aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export interface CodeBlockPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  code?: string;
  language?: string;
  filename?: string;
  /** Hide the copy button. */
  noCopy?: boolean;
}

/** Migration of gallery prim CtaCopyCode / CtaCodeSnippet: labelled code block with copy button. */
export const CodeBlockWorker = React.forwardRef<HTMLDivElement, CodeBlockPropsWorker>(function CodeBlockWorker(
  { className, code = "", language, filename, noCopy = false, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div ref={ref} className={cn("overflow-hidden rounded-lg border border-border bg-muted/40", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-1.5">
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{filename ?? language ?? "code"}</span>
        {!noCopy && (
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy code"}
            className={cn("flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
          >
            {copied ? <TickIcon className="size-3.5 text-success" /> : <CopyIcon />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-foreground" data-language={language}>
        <code>{code}</code>
      </pre>
    </div>
  );
});
