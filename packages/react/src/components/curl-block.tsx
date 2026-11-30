"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CurlBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  method?: string;
  url: string;
  headers?: Record<string, string>;
  /** Request body, sent as --data. */
  body?: string;
  /** Replace secrets with a placeholder in the displayed and copied command. */
  maskAuth?: boolean;
}

/** Build a multi-line curl command from parts. Exported so docs and tests can reuse it. */
export function buildCurl({ method = "GET", url, headers = {}, body, maskAuth = false }: Pick<CurlBlockProps, "method" | "url" | "headers" | "body" | "maskAuth">) {
  const q = (s: string) => "'" + s.replace(/'/g, "'\\''") + "'";
  const lines = ["curl -X " + method + " " + q(url)];
  for (const [k, v] of Object.entries(headers)) lines.push("-H " + q(k + ": " + (maskAuth && /^authorization$/i.test(k) ? "Bearer <YOUR_API_KEY>" : v)));
  if (body) lines.push("-d " + q(body));
  return lines.join(" \\\n  ");
}

/** A copy-ready curl command. Builds quoting for you, can mask the Authorization header, and copies the exact text shown. */
const CurlBlock = React.forwardRef<HTMLDivElement, CurlBlockProps>(({ method, url, headers, body, maskAuth = true, className, ...props }, ref) => {
  const text = buildCurl({ method, url, headers, body, maskAuth });
  const [copied, setCopied] = React.useState(false);
  return (
    <div ref={ref} className={cn("w-[38rem] max-w-full overflow-hidden rounded-2xl border border-border bg-[hsl(0_0%_5%)] text-[hsl(0_0%_92%)]", className)} {...props}>
      <div className="flex items-center justify-between border-b border-[hsl(0_0%_16%)] pl-4 pr-1"><span className="text-xs text-[hsl(0_0%_60%)]">curl</span>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="inline-flex h-11 items-center rounded-full px-4 text-xs font-medium active:scale-[0.97] [@media(hover:hover)]:hover:bg-[hsl(0_0%_14%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{copied ? "Copied" : "Copy"}</button></div>
      <pre className="m-0 overflow-x-auto p-4 font-mono text-xs leading-5"><code>{text}</code></pre>
    </div>
  );
});
CurlBlock.displayName = "CurlBlock";

export { CurlBlock };
