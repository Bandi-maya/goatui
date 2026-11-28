"use client";

import { useState } from "react";

export default function CtaAuthSwitch() {
  const [mode, setMode] = useState<"up" | "in">("up");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium" aria-live="polite">{mode === "up" ? "Create your account" : "Welcome back"}</p>
          <form className="mt-3 space-y-2" onSubmit={(e) => e.preventDefault()}>
            <input aria-label="Email" type="email" placeholder="Email" className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
            <input aria-label="Password" type="password" placeholder="Password" className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
            <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{mode === "up" ? "Sign up" : "Sign in"}</button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">
            {mode === "up" ? "Have an account? " : "New here? "}
            <button type="button" onClick={() => setMode(mode === "up" ? "in" : "up")} className="whitespace-nowrap rounded-md py-1 text-foreground underline underline-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{mode === "up" ? "Sign in" : "Sign up"}</button>
          </p>
        </div>
      </div>
    </section>
  );
}
