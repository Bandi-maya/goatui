import type { Metadata } from "next";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Theming | @goatui/react",
  description: "Themes and --goat-* design tokens in @goatui/react.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary p-4 text-xs leading-relaxed text-foreground">
      <code className="font-mono break-words">{children}</code>
    </pre>
  );
}

const TOKENS = [
  ["--goat-background / --goat-foreground", "Page surface and default text"],
  ["--goat-card / --goat-popover", "Elevated surfaces and floating panels"],
  ["--goat-primary / --goat-primary-foreground", "Brand actions"],
  ["--goat-secondary / --goat-muted / --goat-accent", "Subtle fills and hover states"],
  ["--goat-destructive / --goat-success / --goat-warning", "States"],
  ["--goat-border / --goat-input / --goat-ring", "Borders, field borders, focus rings"],
];

export default function ThemingPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero
          eyebrow="Package"
          title="Theming"
          lead="Eight themes, one token layer. Components never hardcode a palette color."
        />
        <div className="mt-10 space-y-12 text-left">
          <section>
            <h2 className="text-lg font-semibold text-foreground">Pick a theme</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The provider applies a theme class plus light or dark to the page root. The choice persists in the
              browser under the goat-theme key and syncs across tabs.
            </p>
            <Code>{`import { GoatProvider, useGoatTheme } from "@goatui/react";\n\n<GoatProvider defaultTheme="leather-black">...</GoatProvider>\n\nfunction ThemePicker() {\n  const { theme, mode, themes, setTheme, toggleTheme } = useGoatTheme();\n  // ...\n}`}</Code>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">The eight themes</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              goat-light, goat-dark, leather-black, midnight-blue, cyber-neon, glass-frost, enterprise-gray and
              luxury-gold. The same names the gallery uses, so one class controls both.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Tokens</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Colors are HSL triplets on --goat-* custom properties. Override a token once and every component
              follows.
            </p>
            <div className="mt-4 overflow-hidden rounded-md border border-border">
              {TOKENS.map(([token, use]) => (
                <div key={token} className="grid gap-1 border-b border-border px-3 py-2 text-xs last:border-0 sm:grid-cols-[1fr_1fr] sm:gap-3">
                  <span className="break-words font-mono text-primary">{token}</span>
                  <span className="text-muted-foreground">{use}</span>
                </div>
              ))}
            </div>
            <Code>{`:root {\n  --goat-primary: 217 91% 60%; /* brand blue */\n  --goat-radius: 1rem;\n}`}</Code>
          </section>
        </div>
      </div>
    </Layout>
  );
}
