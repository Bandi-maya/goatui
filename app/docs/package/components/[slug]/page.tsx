import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { COMPONENT_DOCS, getComponentDoc } from "../../components-data";
import { ComponentDemo } from "../../component-demo";
import { ComponentsSidebar } from "../../components-nav";

export function generateStaticParams() {
  return COMPONENT_DOCS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  return { title: doc ? `${doc.name} | @goatui/react` : "@goatui/react" };
}

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary p-4 text-xs leading-relaxed text-foreground">
      <code className="font-mono break-words">{children}</code>
    </pre>
  );
}

export default async function ComponentDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  if (!doc) notFound();

  return (
    <Layout>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
            <ComponentsSidebar current={doc.slug} />
          </div>
        </aside>
        <div className="min-w-0 max-w-4xl">
        <details className="mb-6 rounded-lg border border-border p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium text-foreground">Browse components</summary>
          <div className="mt-3">
            <ComponentsSidebar current={doc.slug} />
          </div>
        </details>
        <nav className="text-xs text-muted-foreground">
          <Link href="/docs/package" className="hover:text-foreground">
            @goatui/react
          </Link>
          <span className="mx-2">/</span>
          <Link href="/docs/package/components" className="hover:text-foreground">
            Components
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{doc.name}</span>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground">{doc.name}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{doc.description}</p>

        <div className="mt-8">
          <ComponentDemo slug={doc.slug} />
        </div>

        <h2 className="mt-10 text-lg font-semibold text-foreground">Usage</h2>
        <Code>{doc.usage}</Code>

        <h2 className="mt-10 text-lg font-semibold text-foreground">Props</h2>
        <div className="mt-3 overflow-hidden rounded-md border border-border">
          <div className="hidden grid-cols-[8rem_1fr_7rem_1fr] gap-3 border-b border-border bg-secondary/60 px-3 py-2 text-xs font-semibold text-foreground sm:grid">
            <span>Prop</span>
            <span>Type</span>
            <span>Default</span>
            <span>Description</span>
          </div>
          {doc.props.map((p) => (
            <div
              key={p.name}
              className="grid gap-1 border-b border-border px-3 py-3 text-xs last:border-0 sm:grid-cols-[8rem_1fr_7rem_1fr] sm:gap-3 sm:py-2"
            >
              <span className="break-words font-mono font-semibold text-primary">{p.name}</span>
              <span className="break-words font-mono text-muted-foreground">
                <span className="mr-1 font-sans font-semibold text-foreground sm:hidden">Type:</span>
                {p.type}
              </span>
              <span className="break-words font-mono text-muted-foreground">
                <span className="mr-1 font-sans font-semibold text-foreground sm:hidden">Default:</span>
                {p.default}
              </span>
              <span className="break-words text-muted-foreground">{p.description}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {doc.name} also accepts the native attributes of its underlying element, forwards refs, and merges className
          last.
        </p>
        </div>
      </div>
    </Layout>
  );
}
