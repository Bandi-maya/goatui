"use client";
import { CountrySelect, TimePicker, SkillsMultiSelect, PhoneField } from "@/components/catalog/InputFamily";
import { OnboardingWizard, WaitlistForm } from "@/components/catalog/FormsFamily";
import { SplitDropdownButton } from "@/components/catalog/ButtonFamilyB";
import { MultiSelectFilterButton } from "@/components/catalog/ButtonFamilyC";

const items: [string, React.ComponentType, string?][] = [
  ["CountrySelect", CountrySelect], ["TimePicker", TimePicker], ["SkillsMultiSelect", SkillsMultiSelect], ["PhoneField", PhoneField],
  ["OnboardingWizard", OnboardingWizard, "ffx"], ["WaitlistForm", WaitlistForm, "ffx"], ["SplitDropdownButton", SplitDropdownButton], ["MultiSelectFilterButton", MultiSelectFilterButton],
];
export default function Page() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 16, gridTemplateColumns: "1fr" }}>
      {items.map(([n, C, r]) => (<section key={n} data-n={n} style={{ padding: 12, minHeight: 300 }}><div className={r}><C /></div></section>))}
    </div>
  );
}
