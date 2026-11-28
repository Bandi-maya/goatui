import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { ScaledFrame, WhenVisible } from "@/components/catalog/scaled-frame";

export const metadata: Metadata = { title: "Showcase | Goat UI", description: "Live pieces built with Goat UI." };

const pieces = [
  { file: "floating-panel", name: "Floating panel", note: "A panel that floats over the page and moves with you.", w: 640, h: 260 },
  { file: "inline-edit", name: "Inline edit", note: "Click text to edit it where it sits.", w: 400, h: 260 },
  { file: "overlay-scrollbar", name: "Overlay scrollbar", note: "A slim scrollbar that stays out of the way.", w: 640, h: 260 },
  { file: "rolling-countdown", name: "Rolling countdown", note: "Digits that roll as the time changes.", w: 400, h: 260 },
  { file: "scrolling-strip", name: "Scrolling strip", note: "A looping strip for logos or quotes.", w: 640, h: 260 },
];

export default function ShowcasePage() {
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Showcase" title="Built with Goat UI" lead="Live pieces you can use right here. Try them, then take the code." />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {pieces.map((p) => (
            <li key={p.file} className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
              <WhenVisible className="min-h-40 border-b border-border bg-secondary">
                <ScaledFrame src={`/goat-extras/${p.file}.html`} title={p.name} w={p.w} h={p.h} maxScale={1.4} lazy />
              </WhenVisible>
              <div className="p-4 text-left">
                <h2 className="text-base font-semibold text-foreground">{p.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground break-words">{p.note}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">Want more? See the <Link href="/blocks" className="font-medium text-primary underline-offset-4 hover:underline">blocks</Link> and <Link href="/templates" className="font-medium text-primary underline-offset-4 hover:underline">templates</Link>.</p>
      </div>
    </Layout>
  );
}
