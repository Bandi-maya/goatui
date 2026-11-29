"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

const GLYPHS = "!<>-_/[]{}=+*^?#";
const LABEL = "Deploy to production";

export default function ButtonScramble() {
  const [text, setText] = React.useState(LABEL);
  const [sent, setSent] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame += 1;
      const reveal = Math.floor(frame / 2);
      let out = "";
      for (let i = 0; i < LABEL.length; i++) {
        const ch = LABEL[i];
        out += ch === " " ? " " : i < reveal ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setText(out);
      if (reveal >= LABEL.length) { window.clearInterval(timer.current); setText(LABEL); }
    }, 28);
  };

  React.useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-col items-center gap-3 rounded-[10px] border border-border bg-card p-6 @xl:p-8">
          <button
            type="button"
            onMouseEnter={scramble}
            onFocus={scramble}
            onClick={() => setSent((s) => !s)}
            aria-live="polite"
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold whitespace-nowrap text-primary-foreground shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none select-none hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[0.97] motion-reduce:transition-none"
          >
            {sent ? (
              <span className="inline-flex items-center gap-1.5 font-mono tracking-tight"><HugeiconsIcon icon={Tick02Icon} size={15} strokeWidth={2.5} aria-hidden />Deployed</span>
            ) : (
              <span className="font-mono tracking-tight">{text}</span>
            )}
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2.5} aria-hidden className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </button>
          <p className="text-center text-xs text-muted-foreground break-words">Hover the button — the label decodes itself. Click to confirm.</p>
        </div>
      </div>
    </section>
  );
}
