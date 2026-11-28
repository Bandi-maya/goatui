import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Getting started | Goat UI", description: "Copy a component, paste it, and theme it." };

function Code({ children }: { children: string }) {
  return <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-secondary p-4 text-xs leading-relaxed text-foreground"><code className="font-mono">{children}</code></pre>;
}

const steps = [
  { id: "pick", title: "Pick a component", body: <>Open the <Link href="/components" className="font-medium text-primary underline-offset-4 hover:underline">component gallery</Link> and choose a piece. Every card has a live preview.</> },
  { id: "copy", title: "Copy the code", body: <>Use the Copy Code button under the preview. Each piece is one file with no hidden imports beyond React and the icon set.</> },
  { id: "paste", title: "Paste it into your app", body: <>Save it in your components folder and import it like any other component.</>, code: `import PricingSeatGrid from "@/app/components/ui/pricing-seat-grid";\n\nexport default function Page() {\n  return <PricingSeatGrid />;\n}` },
  { id: "theme", title: "Set your colours once", body: <>Components read colour variables from your stylesheet, so you change a token and every piece follows.</>, code: `:root {\n  --background: 0 0% 100%;\n  --foreground: 222 47% 11%;\n  --primary: 217 91% 60%;\n  --border: 214 32% 91%;\n}` },
  { id: "modes", title: "Switch themes", body: <>Themes are classes on the page root: goat-light, goat-dark, leather-black, midnight-blue, cyber-neon, glass-frost, enterprise-gray and luxury-gold. The choice is stored in the browser under the key goat-theme.</>, code: `document.documentElement.classList.add("theme-goat-light", "light");\nlocalStorage.setItem("goat-theme", "goat-light");` },
  { id: "export", title: "Ship it as static files", body: <>Goat UI works with a Next.js static export.</>, code: `// next.config.ts\nconst nextConfig = {\n  output: "export",\n  images: { unoptimized: true },\n};\nexport default nextConfig;` },
];

export default function GuidePage() {
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Guide" title="Getting started" lead="Six steps from the gallery to your own page. No install step for the components themselves." />
        <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="Steps" className="hidden text-left lg:block">
            <ol className="sticky top-24 space-y-2 text-sm">
              {steps.map((s, i) => (
                <li key={s.id}><a href={`#${s.id}`} className="flex gap-2 text-muted-foreground transition-colors hover:text-foreground"><span className="tabular-nums">{i + 1}.</span><span>{s.title}</span></a></li>
              ))}
            </ol>
          </nav>
          <ol className="min-w-0 space-y-10 text-left">
            {steps.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-xs font-semibold tabular-nums text-primary-foreground">{i + 1}</span>
                  <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                {s.code && <Code>{s.code}</Code>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Layout>
  );
}
