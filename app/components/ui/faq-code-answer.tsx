"use client";

import * as React from "react";

export default function FaqCodeAnswer() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3">
          <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="text-left text-sm font-medium break-words">How do I install it?</button>
          {open && (
            <div className="animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="mt-1 text-xs text-muted-foreground break-words">Copy the file, then import it.</p>
              <pre className="mt-2 rounded-md border border-border bg-muted p-2 text-xs whitespace-pre-wrap break-all"><code>{`import Card from "./card";`}</code></pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
