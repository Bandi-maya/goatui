import type { Metadata } from "next";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { COMPONENT_DOCS } from "../components-data";
import { ComponentsIndex } from "../components-nav";

export const metadata: Metadata = {
  title: "Components | @goatui/react",
  description: "Every component in the @goatui/react package, with live examples and props tables.",
};

export default function ComponentsIndexPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero
          eyebrow="Package"
          title="Components"
          lead={`${COMPONENT_DOCS.length} prop-driven components. Each page has a live example, usage and a props table.`}
        />
        <ComponentsIndex />
      </div>
    </Layout>
  );
}
