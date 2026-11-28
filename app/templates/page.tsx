import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { ScaledFrame, WhenVisible } from "@/components/catalog/scaled-frame";
import { TEMPLATES } from "@/lib/site-blocks";

export const metadata: Metadata = { title: "Templates | Goat UI", description: "Full page layouts built from Goat UI blocks." };

export default function TemplatesPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Templates" title="Whole pages, ready to adapt" lead={`${TEMPLATES.length} full page layouts. Each one is built from the same blocks and theme tokens, so a colour change in one place carries through.`} />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {TEMPLATES.map((t) => (
            <li key={t.file} className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
              <WhenVisible className="min-h-48 border-b border-border bg-secondary">
                <ScaledFrame src={`/goat-blocks/${t.file}.html`} title={t.name} w={1280} h={800} interactive={false} lazy />
              </WhenVisible>
              <div className="flex flex-1 flex-col gap-1 p-4 text-left">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h2 className="text-base font-semibold text-foreground">{t.name}</h2>
                  <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">{t.tag}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground break-words">{t.note}</p>
                <Link href={`/goat-blocks/${t.file}.html`} className="mt-3 inline-flex w-fit min-h-9 items-center whitespace-nowrap rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Preview template</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
