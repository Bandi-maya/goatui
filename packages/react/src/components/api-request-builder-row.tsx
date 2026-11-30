"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiRequestBuilderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onChange" | "defaultValue"> {
  defaultMethod?: ApiMethod;
  defaultUrl?: string;
  onSend?: (method: ApiMethod, url: string) => void;
}

const METHOD_TONE: Record<ApiMethod, string> = {
  GET: "text-success",
  POST: "text-primary",
  PUT: "text-warning",
  PATCH: "text-warning",
  DELETE: "text-destructive",
};

/** API request builder row: method picker, URL input and send for try-it lessons. */
export const ApiRequestBuilderRow = React.forwardRef<HTMLDivElement, ApiRequestBuilderRowProps>(function ApiRequestBuilderRow(
  { className, defaultMethod = "GET", defaultUrl = "/api/badges", onSend, ...props }, ref
) {
  const [method, setMethod] = React.useState<ApiMethod>(defaultMethod);
  const [url, setUrl] = React.useState(defaultUrl);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <form
        className="flex items-stretch gap-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          onSend?.(method, url);
        }}
      >
        <select
          aria-label="HTTP method"
          value={method}
          onChange={(e) => setMethod(e.target.value as ApiMethod)}
          className={cn("shrink-0 rounded-md border border-input bg-background px-2 py-1.5 font-mono text-xs font-semibold", METHOD_TONE[method], FOCUS_RING)}
        >
          {(Object.keys(METHOD_TONE) as ApiMethod[]).map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-label="Request URL"
          spellCheck={false}
          className={cn("min-w-0 flex-1 rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        />
        <button
          type="submit"
          className={cn("shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90", FOCUS_RING)}
        >
          Send
        </button>
      </form>
    </div>
  );
});
