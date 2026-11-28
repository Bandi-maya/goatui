"use client";
import { catalogItems } from "@/lib/catalog-index";
import { LiveFamily } from "@/components/catalog/family-loaders";
export default function Page() {
  return (
    <div style={{ padding: 12, display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fill,minmax(min(340px,100%),1fr))" }}>
      {catalogItems.map((it) => (
        <section key={it.id} data-id={it.id} style={{ border: "1px dashed #8884", padding: 8, borderRadius: 10, minHeight: 40, overflow: "hidden", position: "relative" }}>
          <LiveFamily family={it.family} name={it.name} />
        </section>
      ))}
    </div>
  );
}
