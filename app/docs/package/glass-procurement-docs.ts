import type { ComponentDoc } from "./components-data";

/** Docs entries for the procurement family, spread at the end of COMPONENT_DOCS. */
export const PROCUREMENT_DOCS: ComponentDoc[] = [
  {
    "slug": "purchase-request-card",
    "name": "PurchaseRequestCard",
    "description": "Purchase request with approve and reject-with-reason.",
    "usage": "import { PurchaseRequestCard } from \"@goatui/react\";\n\n<PurchaseRequestCard title={title} />",
    "propsTitle": "PurchaseRequestCard",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "requester",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "amount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "vendor",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "reason",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "status",
        "type": "RequestStatus",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onApprove",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onReject",
        "type": "(reason: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "approval-chain-stepper",
    "name": "ApprovalChainStepper",
    "description": "Ordered approvers with worded states.",
    "usage": "import { ApprovalChainStepper } from \"@goatui/react\";\n\n<ApprovalChainStepper steps={steps} />",
    "propsTitle": "ApprovalChainStepper",
    "props": [
      {
        "name": "steps",
        "type": "readonly ApprovalStep[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "orientation",
        "type": "\"vertical\" | \"horizontal\"",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "vendor-scorecard",
    "name": "VendorScorecard",
    "description": "Supplier metrics with worded ratings.",
    "usage": "import { VendorScorecard } from \"@goatui/react\";\n\n<VendorScorecard vendor={vendor} />",
    "propsTitle": "VendorScorecard",
    "props": [
      {
        "name": "vendor",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "period",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "metrics",
        "type": "readonly VendorMetric[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "good",
        "type": "number",
        "default": "undefined",
        "description": "Score at or above which a metric counts as good. Default 80."
      },
      {
        "name": "concern",
        "type": "number",
        "default": "undefined",
        "description": "Below this the metric is a concern. Default 60."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "quote-comparison-row",
    "name": "QuoteComparisonRow",
    "description": "One vendor quote with gap to lowest and select.",
    "usage": "import { QuoteComparisonRow } from \"@goatui/react\";\n\n<QuoteComparisonRow vendor={vendor} />",
    "propsTitle": "QuoteComparisonRow",
    "props": [
      {
        "name": "vendor",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "price",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "lowest",
        "type": "number",
        "default": "undefined",
        "description": "Lowest price among the quotes, to show the gap."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "leadTime",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "terms",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "selected",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSelect",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "po-line-item-row",
    "name": "PoLineItemRow",
    "description": "Editable purchase order line with validation.",
    "usage": "import { PoLineItemRow } from \"@goatui/react\";\n\n<PoLineItemRow line={line} />",
    "propsTitle": "PoLineItemRow",
    "props": [
      {
        "name": "line",
        "type": "PoLine",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onChange",
        "type": "(line: PoLine) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onRemove",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "budget-remaining-bar",
    "name": "BudgetRemainingBar",
    "description": "Budget left after spend and commitments.",
    "usage": "import { BudgetRemainingBar } from \"@goatui/react\";\n\n<BudgetRemainingBar budget={budget} />",
    "propsTitle": "BudgetRemainingBar",
    "props": [
      {
        "name": "budget",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "spent",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "committed",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "contract-renewal-row",
    "name": "ContractRenewalRow",
    "description": "Contract renewal with worded urgency.",
    "usage": "import { ContractRenewalRow } from \"@goatui/react\";\n\n<ContractRenewalRow vendor={vendor} />",
    "propsTitle": "ContractRenewalRow",
    "props": [
      {
        "name": "vendor",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "contract",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "daysLeft",
        "type": "number",
        "default": "required",
        "description": "Whole days until renewal; negative means already past."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "autoRenews",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onRenew",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCancel",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "delivery-receipt-checklist",
    "name": "DeliveryReceiptChecklist",
    "description": "Goods-in check with short and extra lines.",
    "usage": "import { DeliveryReceiptChecklist } from \"@goatui/react\";\n\n<DeliveryReceiptChecklist items={items} />",
    "propsTitle": "DeliveryReceiptChecklist",
    "props": [
      {
        "name": "items",
        "type": "readonly DeliveryItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onConfirm",
        "type": "(received: Record<string, number>) => void",
        "default": "undefined",
        "description": "Called with received quantities by item id."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "spend-category-tile",
    "name": "SpendCategoryTile",
    "description": "Category spend tile with share and change.",
    "usage": "import { SpendCategoryTile } from \"@goatui/react\";\n\n<SpendCategoryTile category={category} />",
    "propsTitle": "SpendCategoryTile",
    "props": [
      {
        "name": "category",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "amount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "share",
        "type": "number",
        "default": "required",
        "description": "Share of total spend, 0 to 100."
      },
      {
        "name": "change",
        "type": "number",
        "default": "undefined",
        "description": "Change against last period, in percent."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSelect",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "selected",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "supplier-onboarding-step",
    "name": "SupplierOnboardingStep",
    "description": "Supplier onboarding step with state and submit.",
    "usage": "import { SupplierOnboardingStep } from \"@goatui/react\";\n\n<SupplierOnboardingStep title={title} />",
    "propsTitle": "SupplierOnboardingStep",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "description",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "state",
        "type": "OnboardingState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "blockedReason",
        "type": "string",
        "default": "undefined",
        "description": "Shown when blocked."
      },
      {
        "name": "onSubmit",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "invoice-match-row",
    "name": "InvoiceMatchRow",
    "description": "Three-way invoice, PO and receipt match.",
    "usage": "import { InvoiceMatchRow } from \"@goatui/react\";\n\n<InvoiceMatchRow invoice={invoice} />",
    "propsTitle": "InvoiceMatchRow",
    "props": [
      {
        "name": "invoice",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "vendor",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "invoiceAmount",
        "type": "number",
        "default": "required",
        "description": "Invoice, purchase order and receipt amounts, for a three-way match."
      },
      {
        "name": "poAmount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "receiptAmount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "tolerance",
        "type": "number",
        "default": "undefined",
        "description": "Differences up to this amount count as matched. Default 0."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "approval-delegation-card",
    "name": "ApprovalDelegationCard",
    "description": "Delegate approvals for a date range with a limit.",
    "usage": "import { ApprovalDelegationCard } from \"@goatui/react\";\n\n<ApprovalDelegationCard delegates={delegates} />",
    "propsTitle": "ApprovalDelegationCard",
    "props": [
      {
        "name": "delegates",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onSave",
        "type": "(value: DelegationValue) => void",
        "default": "undefined",
        "description": "Called when the delegation is saved."
      },
      {
        "name": "onRevoke",
        "type": "() => void",
        "default": "undefined",
        "description": "Called when an active delegation is ended."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  }
];
