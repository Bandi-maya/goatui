import type { Metadata } from "next";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Changelog | Goat UI", description: "What changed in Goat UI, newest first." };

const releases = [
  { date: "Nov 28, 2026", title: "Glass controls and standalone pages", items: ["Liquid glass controls now respond to touch and keys", "Catalog filters and detail views fixed", "Standalone pieces get their own pages"] },
  { date: "Nov 26, 2026", title: "Components library", items: ["557 item catalog with live previews", "Blocks, glass and standalone families", "Modal slide animations, TSX and JSX code views", "Back button and scroll position restore", "Centred, responsive previews on every size"] },
  { date: "Nov 25, 2026", title: "New landing page", items: ["Light and dark landing, matched to the design mocks", "Served at the root of the site"] },
  { date: "Nov 24, 2026", title: "Component families", items: ["Twelve families: menus, modals, tables, toasts, charts, navbars, sliders, lists, loaders, badges, sections and forms", "Overlay, nav flow and data display families", "Spring calendar picker", "Lab pages for every family"] },
  { date: "Jun 19, 2026", title: "Registry and navigation", items: ["Component registry generated from the UI folder", "Sidebar categories and documentation navigation"] },
  { date: "Jun 18, 2026", title: "First release", items: ["Design tokens and global stylesheet on Tailwind CSS", "Buttons, checkboxes and the first documented components", "Documentation viewer with live preview and code"] },
];

export default function ChangelogPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Changelog" title="What changed" lead="Newest first. Each entry lists what you can use today." />
        <ol className="mt-8 space-y-0">
          {releases.map((r, i) => (
            <li key={r.date} className="grid gap-x-6 gap-y-1 border-b border-border py-6 text-left sm:grid-cols-[8rem_1fr]">
              <time className="whitespace-nowrap text-xs font-medium tabular-nums text-muted-foreground sm:pt-1">{r.date}</time>
              <div>
                <h2 className="flex flex-wrap items-center gap-2 text-base font-semibold text-foreground">{r.title}{i === 0 && <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Latest</span>}</h2>
                <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                  {r.items.map((it) => (
                    <li key={it} className="flex items-start gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" /><span className="break-words">{it}</span></li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Layout>
  );
}
