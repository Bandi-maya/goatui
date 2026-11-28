"use client";
import { catalogItems } from "@/lib/catalog-index";
import { LiveFamily } from "@/components/catalog/family-loaders";
const FAMS = ["FormsFamily"];
export default function Page() {
  const items = FAMS.flatMap((f) => catalogItems.filter((i) => i.family === f));
  return (
    <div style={{ padding: 8, display: "grid", gap: 10, gridTemplateColumns: "1fr" }}>
      {items.map((it) => (
        <section key={it.id} data-id={it.id} style={{ position: "relative", padding: 4, minHeight: 40, overflow: "hidden" }}>
          <LiveFamily family={it.family} name={it.name} />
        </section>
      ))}
    </div>
  );
}
