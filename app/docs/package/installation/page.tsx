import type { Metadata } from "next";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Installation | @goatui/react",
  description: "Install and set up the @goatui/react package.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary p-4 text-xs leading-relaxed text-foreground">
      <code className="font-mono break-words">{children}</code>
    </pre>
  );
}

const steps = [
  {
    id: "install",
    title: "Install the package",
    body: "React 18.3 or 19 is the only requirement. The package is in preparation for the public npm registry.",
    code: `npm install @goatui/react`,
  },
  {
    id: "styles",
    title: "Import the stylesheet once",
    body: "The compiled CSS ships the design tokens and the utilities the components use. It has no preflight, so it never resets your global styles.",
    code: `// app/layout.tsx or your app entry\nimport "@goatui/react/styles.css";`,
  },
  {
    id: "provider",
    title: "Wrap your app in the provider",
    body: "GoatProvider applies the theme classes to the page root, persists the choice, and syncs it across tabs.",
    code: `import { GoatProvider } from "@goatui/react";\n\nexport default function App({ children }) {\n  return <GoatProvider defaultTheme="goat-light">{children}</GoatProvider>;\n}`,
  },
  {
    id: "use",
    title: "Use the components",
    body: "Every component is typed, forwards refs, spreads native HTML props, and merges className last.",
    code: `import { Button, Field, Input } from "@goatui/react";\n\n<Field label="Email" htmlFor="email" required>\n  <Input id="email" />\n</Field>\n<Button variant="default">Save</Button>`,
  },
];

export default function InstallationPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Package" title="Installation" lead="Four steps from install to your first component." />
        <ol className="mt-10 space-y-10 text-left">
          {steps.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-24">
              <div className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-xs font-semibold tabular-nums text-primary-foreground">
                  {i + 1}
                </span>
                <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <Code>{s.code}</Code>
            </li>
          ))}
        </ol>
      </div>
    </Layout>
  );
}
