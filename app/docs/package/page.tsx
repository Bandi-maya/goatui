import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { PackageDemos } from "./demos";

export const metadata: Metadata = {
  title: "The npm package | Goat UI",
  description: "@goatui/react: the prop-driven, themeable GoatUI component package.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary p-4 text-xs leading-relaxed text-foreground">
      <code className="font-mono break-words">{children}</code>
    </pre>
  );
}

export default function PackageDocsPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero
          eyebrow="Package"
          title="@goatui/react"
          lead="The GoatUI components as a typed, prop-driven npm package, with design tokens and eight themes. Currently in preparation for the public npm registry."
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/docs/package/installation", title: "Installation", body: "Install, stylesheet, provider, first component." },
            { href: "/docs/package/theming", title: "Theming", body: "Eight themes and the --goat-* token layer." },
            { href: "/docs/package/components", title: "Components", body: "Live examples and props tables." },
            { href: "/docs/package/playground", title: "Playground", body: "Flip props and watch the component update." },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-secondary/50"
            >
              <div className="text-sm font-semibold text-foreground">{c.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.body}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 space-y-12 text-left">
          <section>
            <h2 className="text-lg font-semibold text-foreground">Install and set up</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Install the package, import its compiled stylesheet once, and wrap the app in the provider.
            </p>
            <Code>{`npm install @goatui/react`}</Code>
            <Code>{`import "@goatui/react/styles.css";
import { GoatProvider } from "@goatui/react";

export default function App({ children }) {
  return <GoatProvider defaultTheme="goat-light">{children}</GoatProvider>;
}`}</Code>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Use the components</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every component is typed, forwards refs, spreads native HTML props, and merges your className last.
            </p>
            <Code>{`import { Button, Field, Input, toast } from "@goatui/react";

<Field label="Email" htmlFor="email" required>
  <Input id="email" placeholder="you@example.com" />
</Field>
<Button onClick={() => toast.success("Saved")}>Save</Button>`}</Code>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Live from the package</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Everything below is rendered by @goatui/react on this page, not by the gallery. Switch the site theme and these follow, because they read the same token classes.
            </p>
            <div className="mt-6">
              <PackageDemos />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Themes and tokens</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The same eight themes as the gallery: goat-light, goat-dark, leather-black, midnight-blue, cyber-neon,
              glass-frost, enterprise-gray and luxury-gold. Colours are --goat-* custom properties, so overriding one
              token re-themes every component.
            </p>
            <Code>{`import { useGoatTheme } from "@goatui/react";

const { theme, mode, setTheme, toggleTheme, themes } = useGoatTheme();`}</Code>
          </section>
        </div>
      </div>
    </Layout>
  );
}
