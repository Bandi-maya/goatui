"use client";

import { type ReactNode } from "react";
import { InvoiceSheet, ReceiptSlip, ResumePage, ReportCover, LetterTemplate, PdfToolbar, PageThumbnailStrip, AnnotationPins, SignatureBlock, WatermarkOverlay } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-2xl">{node}</div>;

/** Live examples for the document and print docs pages. */
export const DOCUMENTS_DEMOS: Record<string, () => ReactNode> = {
  "invoice-sheet": () => box(<InvoiceSheet number="2026-014" issued="1 Nov 2026" due="30 Nov 2026" from={{ name: "North Studio", address: "12 Harbour Road" }} to={{ name: "Acme Ltd", address: "88 King Street" }} taxRate={0.18} discount={50} notes="Payment by bank transfer within 30 days." lines={[{ id: "1", description: "Brand design", quantity: 1, unitPrice: 1200 }, { id: "2", description: "Site build (hours)", quantity: 24, unitPrice: 75 }]} />),
  "receipt-slip": () => box(<ReceiptSlip merchant="Corner Cafe" date="29 Nov 2026, 10:42" taxRate={0.08} payment="Visa ending 4242" items={[{ id: "1", name: "Flat white", quantity: 2, price: 4.5 }, { id: "2", name: "Croissant", quantity: 1, price: 3.8 }]} />),
  "resume-page": () => box(<ResumePage name="Ada Lovelace" headline="Software engineer" contact={["ada@example.com", "London"]} summary="Builds reliable interfaces and the tools behind them." sections={[{ heading: "Experience", entries: [{ id: "1", title: "Senior engineer", org: "Analytical Co", period: "2022 to now", bullets: ["Led the design system", "Cut build time by half"] }, { id: "2", title: "Engineer", org: "Difference Ltd", period: "2018 to 2022" }] }, { heading: "Education", entries: [{ id: "3", title: "BSc Mathematics", org: "University of London", period: "2014 to 2018" }] }]} skills={["TypeScript", "React", "Accessibility"]} />),
  "report-cover": () => box(<ReportCover label="Confidential" title="Annual product report" subtitle="Results, risks and the year ahead" author="Product team" date="November 2026" />),
  "letter-template": () => box(<LetterTemplate sender={{ name: "Ada Lovelace", address: "1 Analytical Way" }} recipient={{ name: "Charles Babbage", address: "2 Engine Street" }} date="29 November 2026" subject="Collaboration proposal" paragraphs={["Thank you for your time last week.", "I would like to propose a short pilot of the new engine design in the new year."]} />),
  "pdf-toolbar": () => box(<PdfToolbar pageCount={12} />),
  "page-thumbnail-strip": () => box(<PageThumbnailStrip pages={[{ id: "1", label: "Cover" }, { id: "2", label: "Summary" }, { id: "3", label: "Results" }, { id: "4", label: "Appendix" }]} />),
  "annotation-pins": () => box(<AnnotationPins defaultPins={[{ id: "p1", x: 30, y: 40, text: "Check this figure." }]}><div className="h-56 rounded-xl border border-border bg-card p-4 text-sm text-card-foreground">Revenue grew 12% year on year. Costs stayed flat. Click Add pin, then click here to comment.</div></AnnotationPins>),
  "signature-block": () => box(<SignatureBlock signer="Ada Lovelace" />),
  "watermark-overlay": () => box(<WatermarkOverlay text="DRAFT"><div className="h-48 rounded-xl border border-border bg-card p-4 text-sm text-card-foreground">Contract text goes here. The watermark does not block clicks or selection.</div></WatermarkOverlay>),
};
