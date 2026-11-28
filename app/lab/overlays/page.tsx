"use client";
import { OVERLAY_FAMILY } from "@/components/catalog/OverlayFamily";
import "@/components/catalog/OverlayFamily.css";
export default function Page() {
  return (
    <div style={{ padding: 12, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(min(340px,100%),1fr))" }}>
      {OVERLAY_FAMILY.map((o) => (<section key={o.name} data-n={o.name}><h4 style={{ fontSize: 12, margin: "0 0 6px", opacity: .6 }}>{o.name} {o.label} ({o.kind})</h4><o.Component /></section>))}
    </div>
  );
}
