"use client";
import * as B from "@/components/catalog/ButtonFamilyB";
import * as I from "@/components/catalog/InputFamilyB";
import * as F from "@/components/catalog/FormsFamilyB";
import * as B2 from "@/components/catalog/ButtonFamilyC";
import * as I2 from "@/components/catalog/InputFamilyC";
import * as F2 from "@/components/catalog/FormsFamilyC";
import * as B3 from "@/components/catalog/ButtonFamilyD";
import * as I3 from "@/components/catalog/InputFamilyD";
import * as F3 from "@/components/catalog/FormsFamilyD";

const all: [string, React.ComponentType][] = [
  ...Object.entries(B), ...Object.entries(I), ...Object.entries(F), ...Object.entries(B2), ...Object.entries(I2), ...Object.entries(F2), ...Object.entries(B3), ...Object.entries(I3), ...Object.entries(F3),
] as any;
export default function Page() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill,minmax(min(340px,100%),1fr))" }}>
      {all.map(([n, C]) => (<section key={n} data-n={n} style={{ border: "1px dashed #8884", padding: 12, borderRadius: 12 }}><h4 style={{ fontSize: 12, margin: "0 0 8px", opacity: .6 }}>{n}</h4><C /></section>))}
    </div>
  );
}
