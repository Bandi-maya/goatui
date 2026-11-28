"use client";

import * as React from "react";

export default function CtaShakeOnError() {
  const [v, setV] = React.useState("");
  const [err, setErr] = React.useState(false);
  const box = React.useRef<HTMLInputElement>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^\S+@\S+\.\S+$/.test(v);
    setErr(!ok);
    if (!ok && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.current?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }], { duration: 280, easing: "cubic-bezier(0.23,1,0.32,1)" });
    }
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={submit} noValidate className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="cse" className="block text-sm font-medium break-words">Email</label>
          <input id="cse" ref={box} value={v} onChange={(e) => setV(e.target.value)} aria-invalid={err} placeholder="you@site.com" className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive" />
          <p role="alert" className="mt-1 min-h-4 text-xs text-muted-foreground break-words">{err ? "Enter a valid email." : ""}</p>
          <button type="submit" className="mt-1 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Join</button>
        </form>
      </div>
    </section>
  );
}
