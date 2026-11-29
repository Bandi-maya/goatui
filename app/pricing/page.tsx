"use client";

import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const plans = [
  { name: "Community Free", monthly: "0", annual: "0", lead: "For side projects and open source work.", cta: "Start free", href: "/components", features: ["Core components", "Copy the Tailwind code", "Community support", "All themes"], featured: false },
  { name: "Developer Pro", monthly: "29", annual: "19", lead: "For production apps that need every piece.", cta: "Upgrade to Pro", href: "/docs/guide", features: ["Everything in Free", "Every component", "33 blocks and 12 page templates", "Theme tokens for your brand", "Priority support"], featured: true },
  { name: "Team Enterprise", monthly: "", annual: "", lead: "For teams that share a design system.", cta: "Talk to us", href: "/docs", features: ["Everything in Pro", "Custom token sets", "Private component registry", "Unlimited project seats", "Support with a response target"], featured: false },
];

const faqs = [
  ["Can I use Goat UI in client work?", "Yes. You copy the code into your project and it is yours to adapt."],
  ["What does annual billing change?", "The monthly price drops. Features stay the same."],
  ["Do the components follow my theme?", "Every piece reads the theme colour variables, so a token change updates all of them."],
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Pricing" title="Pick the plan that fits" lead="Start free. Move up when you need the full set of blocks and templates." />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-md border border-border bg-card p-1" role="group" aria-label="Billing period">
            {[["Monthly", false], ["Yearly", true]].map(([l, v]) => (
              <button key={String(l)} type="button" aria-pressed={yearly === v} onClick={() => setYearly(v as boolean)} className={`rounded-md px-3 py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${yearly === v ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{l as string}</button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">Yearly saves $10 a month on Pro.</span>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((p) => {
            const price = yearly ? p.annual : p.monthly;
            return (
              <li key={p.name} className={`flex flex-col rounded-md border bg-card p-6 text-left ${p.featured ? "border-primary" : "border-border"}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h2 className="text-base font-semibold text-foreground">{p.name}</h2>
                  {p.featured && <span className="rounded-md bg-primary px-2 py-0.5 text-xs text-primary-foreground">Popular</span>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.lead}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  {p.monthly === "" ? <span className="text-3xl font-bold text-foreground">Custom</span> : (<><span className="whitespace-nowrap text-4xl font-bold tabular-nums text-foreground">${price}</span><span className="text-sm text-muted-foreground">/month</span></>)}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-foreground"><HugeiconsIcon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-primary" /><span className="break-words">{f}</span></li>
                  ))}
                </ul>
                <Link href={p.href} className={`mt-6 inline-flex min-h-10 w-fit items-center whitespace-nowrap rounded-md px-4 text-sm font-medium transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${p.featured ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-secondary"}`}>{p.cta}</Link>
              </li>
            );
          })}
        </ul>
        <section className="mt-14 max-w-2xl text-left" aria-labelledby="faq-h">
          <h2 id="faq-h" className="text-xl font-semibold text-foreground">Questions</h2>
          <div className="mt-4 space-y-2">
            {faqs.map(([q, a], i) => (
              <div key={q} className="rounded-md border border-border bg-card">
                <button type="button" aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? null : i)} className="w-full px-4 py-3 text-left text-sm font-medium text-foreground">{q}</button>
                {open === i && <p id={`faq-a-${i}`} className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
