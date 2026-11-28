"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";

const FAQS = [
  { q: "Do I need to install anything?", a: "No. Open a component, copy the code, paste it into your project. There is no package to add." },
  { q: "Does it work with Tailwind CSS?", a: "Yes. Every component uses Tailwind classes and reads colours from CSS variables, so it follows your theme." },
  { q: "Can I use it in commercial projects?", a: "Yes. The code is yours once you copy it. Change it however you like." },
  { q: "How does dark mode work?", a: "Components use theme variables. Switch the theme class on your root element and everything follows." },
];

export default function FaqAccordion() {
  const [open, setOpen] = React.useState<number | null>(0);
  const id = React.useId();

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Questions, answered</h2>
        <div className="mt-4 divide-y divide-border border-y border-border @xl:mt-6">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-b${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-p${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-12 w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-medium @xl:text-base"
                  >
                    <span className="min-w-0 text-pretty">{f.q}</span>
                    <HugeiconsIcon
                      icon={Add01Icon}
                      size={18}
                      className="shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none", transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                    />
                  </button>
                </h3>
                <div
                  id={`${id}-p${i}`}
                  role="region"
                  aria-labelledby={`${id}-b${i}`}
                  className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 pr-8 text-sm leading-relaxed text-muted-foreground @xl:text-base">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
