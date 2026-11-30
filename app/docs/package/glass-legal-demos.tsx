"use client";

import { useState, type ReactNode } from "react";
import { CookieConsentBanner, PreferenceTogglePanel, TermsAcceptanceRow, PolicySectionNav, DataExportCard, AccountDeletionFlow, ConsentReceiptRow, AgeGateDialog, AccessibilityStatement, PolicyChangelog, DpaSigningCard, RegionSelector } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;
const cats = [{ id: "needed", label: "Necessary", description: "Keeps the site working.", required: true }, { id: "stats", label: "Analytics", description: "Helps us see what is used." }, { id: "ads", label: "Marketing", description: "Personalised offers." }];

function AgeDemo() {
  const [k, setK] = useState(0);
  return <div><button type="button" onClick={() => setK(k + 1)} className="min-h-11 rounded-xl border border-border bg-card px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Show age gate</button>{k > 0 && <AgeGateDialog key={k} />}</div>;
}
function ExportDemo() {
  const [s, setS] = useState<"idle" | "requested" | "ready">("idle");
  return <DataExportCard state={s} downloadHref="#" expires="in 7 days" onRequest={() => { setS("requested"); window.setTimeout(() => setS("ready"), 2000); }} />;
}

/** Live examples for the legal and compliance docs pages. */
export const LEGAL_DEMOS: Record<string, () => ReactNode> = {
  "cookie-consent-banner": () => box(<CookieConsentBanner categories={cats} policyHref="#policy" />),
  "preference-toggle-panel": () => box(<PreferenceTogglePanel categories={cats} />),
  "terms-acceptance-row": () => box(<TermsAcceptanceRow links={[{ label: "Terms", href: "#terms" }, { label: "Privacy policy", href: "#privacy" }]} />),
  "policy-section-nav": () => box(<PolicySectionNav sections={[{ id: "intro", title: "Introduction" }, { id: "data", title: "Data we collect" }, { id: "rights", title: "Your rights" }]} />),
  "data-export-card": () => box(<ExportDemo />),
  "account-deletion-flow": () => box(<AccountDeletionFlow />),
  "consent-receipt-row": () => box(<div className="space-y-2"><ConsentReceiptRow purpose="Analytics cookies" granted time="12 Nov 2026, 09:14" source="Cookie banner" receiptId="CR-4821" /><ConsentReceiptRow purpose="Marketing email" granted={false} time="3 Oct 2026, 18:02" source="Settings" /></div>),
  "age-gate-dialog": () => box(<AgeDemo />),
  "accessibility-statement": () => box(<AccessibilityStatement standard="WCAG 2.2 AA" conformance="partial" reviewed="November 2026" contactEmail="access@example.com" issues={[{ id: "1", description: "Some charts have no text alternative.", workaround: "Use the data table view." }]} />),
  "policy-changelog": () => box(<PolicyChangelog acceptedVersion="2.0" versions={[{ version: "2.1", date: "1 Nov 2026", summary: "Clarified data retention.", changes: ["Logs are kept for 12 months", "Added a regional data option"] }, { version: "2.0", date: "1 Mar 2026", summary: "Rewrote the policy in plain language." }]} />),
  "dpa-signing-card": () => box(<DpaSigningCard documentHref="#dpa" version="2.1" />),
  "region-selector": () => box(<RegionSelector defaultValue="eu" regions={[{ id: "eu", label: "European Union", note: "Frankfurt, GDPR" }, { id: "uk", label: "United Kingdom", note: "London", disabled: true }, { id: "us", label: "United States", note: "Virginia" }, { id: "in", label: "India", note: "Mumbai" }]} />),
};
