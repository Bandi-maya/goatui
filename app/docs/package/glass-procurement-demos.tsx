"use client";

import type { ReactNode } from "react";
import { PurchaseRequestCard, ApprovalChainStepper, VendorScorecard, QuoteComparisonRow, PoLineItemRow, BudgetRemainingBar, ContractRenewalRow, DeliveryReceiptChecklist, SpendCategoryTile, SupplierOnboardingStep, InvoiceMatchRow, ApprovalDelegationCard } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

/** Live examples for the procurement docs pages. */
export const PROCUREMENT_DEMOS: Record<string, () => ReactNode> = {
  "purchase-request-card": () => box(<PurchaseRequestCard title="12 standing desks" requester="Ana Ruiz" vendor="Deskco" amount={7200} reason="New office floor opens in January." />),
  "approval-chain-stepper": () => box(<ApprovalChainStepper steps={[{ id: "1", approver: "Ana Ruiz", role: "Manager", state: "done", at: "Mon" }, { id: "2", approver: "Bo Chen", role: "Finance", state: "current" }, { id: "3", approver: "Cy Lee", role: "CFO", state: "waiting" }]} />),
  "vendor-scorecard": () => box(<VendorScorecard vendor="Deskco" period="Last 12 months" metrics={[{ id: "a", label: "On-time delivery", value: 92 }, { id: "b", label: "Quality", value: 74 }, { id: "c", label: "Support response", value: 48 }]} />),
  "quote-comparison-row": () => box(<div className="space-y-2"><QuoteComparisonRow vendor="Deskco" price={7200} lowest={6800} leadTime="3 weeks" terms="Net 30" selected /><QuoteComparisonRow vendor="Officely" price={6800} lowest={6800} leadTime="5 weeks" terms="Net 45" /></div>),
  "po-line-item-row": () => box(<PoLineItemRow line={{ id: "1", description: "Standing desk, oak", quantity: 12, unitPrice: 600 }} onRemove={() => {}} />),
  "budget-remaining-bar": () => box(<BudgetRemainingBar label="Facilities Q4" budget={50000} spent={32000} committed={13000} />),
  "contract-renewal-row": () => box(<ContractRenewalRow vendor="Cloudhost" contract="Hosting plan" daysLeft={18} value="$24k per year" autoRenews />),
  "delivery-receipt-checklist": () => box(<DeliveryReceiptChecklist items={[{ id: "a", name: "Standing desk", ordered: 12 }, { id: "b", name: "Cable tray", ordered: 12 }]} />),
  "spend-category-tile": () => box(<div className="grid grid-cols-2 gap-2"><SpendCategoryTile category="Software" amount={48200} share={42} change={8} /><SpendCategoryTile category="Travel" amount={19300} share={17} change={-12} /></div>),
  "supplier-onboarding-step": () => box(<div className="space-y-2"><SupplierOnboardingStep title="Tax form" description="W-9 or equivalent" /><SupplierOnboardingStep title="Insurance certificate" state="blocked" blockedReason="Certificate expired in October." /><SupplierOnboardingStep title="Bank details" state="verified" /></div>),
  "invoice-match-row": () => box(<div className="space-y-2"><InvoiceMatchRow invoice="INV-2041" vendor="Deskco" invoiceAmount={7200} poAmount={7200} receiptAmount={7200} /><InvoiceMatchRow invoice="INV-2042" vendor="Officely" invoiceAmount={6800} poAmount={6800} receiptAmount={6200} /></div>),
  "approval-delegation-card": () => box(<ApprovalDelegationCard delegates={["Bo Chen", "Cy Lee", "Di Ray"]} />),
};
