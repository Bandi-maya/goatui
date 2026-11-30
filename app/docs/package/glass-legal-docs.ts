import type { ComponentDoc } from "./components-data";

/** Docs entries for the legal and compliance family, spread at the end of COMPONENT_DOCS. */
export const LEGAL_DOCS: ComponentDoc[] = [
  {
    "slug": "cookie-consent-banner",
    "name": "CookieConsentBanner",
    "description": "Cookie banner with categories, equal Accept and Reject buttons, and Customize.",
    "usage": "import { CookieConsentBanner } from \"@goatui/react\";\n\n<CookieConsentBanner categories={categories} />",
    "propsTitle": "CookieConsentBanner",
    "props": [
      {
        "name": "categories",
        "type": "readonly ConsentCategory[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onDecision",
        "type": "(choices: Record<string, boolean>) => void",
        "default": "undefined",
        "description": "Called once with the final choices, from Accept all, Reject optional or Save."
      },
      {
        "name": "policyHref",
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
    "slug": "preference-toggle-panel",
    "name": "PreferenceTogglePanel",
    "description": "Per-category privacy switches with required ones locked on.",
    "usage": "import { PreferenceTogglePanel } from \"@goatui/react\";\n\n<PreferenceTogglePanel categories={categories} />",
    "propsTitle": "PreferenceTogglePanel",
    "props": [
      {
        "name": "categories",
        "type": "readonly ConsentCategory[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "Record<string, boolean>",
        "default": "undefined",
        "description": "Initial choices by id. Required categories are always true."
      },
      {
        "name": "onSave",
        "type": "(choices: Record<string, boolean>) => void",
        "default": "undefined",
        "description": "Called with all choices on Save."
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
    "slug": "terms-acceptance-row",
    "name": "TermsAcceptanceRow",
    "description": "Terms checkbox row with document links and an error state.",
    "usage": "import { TermsAcceptanceRow } from \"@goatui/react\";\n\n<TermsAcceptanceRow links={links} />",
    "propsTitle": "TermsAcceptanceRow",
    "props": [
      {
        "name": "links",
        "type": "readonly TermsLink[]",
        "default": "required",
        "description": "Documents being accepted."
      },
      {
        "name": "checked",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCheckedChange",
        "type": "(checked: boolean) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "error",
        "type": "string",
        "default": "undefined",
        "description": "Shows an error and sets aria-invalid. Use after a failed submit."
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
    "slug": "policy-section-nav",
    "name": "PolicySectionNav",
    "description": "In-page nav for a long policy with current section marker.",
    "usage": "import { PolicySectionNav } from \"@goatui/react\";\n\n<PolicySectionNav sections={sections} />",
    "propsTitle": "PolicySectionNav",
    "props": [
      {
        "name": "sections",
        "type": "readonly PolicySection[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "active",
        "type": "string",
        "default": "undefined",
        "description": "Id of the section currently in view. Without it the nav tracks clicks."
      },
      {
        "name": "onNavigate",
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
    "slug": "data-export-card",
    "name": "DataExportCard",
    "description": "Data export request with format, pending state and download.",
    "usage": "import { DataExportCard } from \"@goatui/react\";\n\n<DataExportCard />",
    "propsTitle": "DataExportCard",
    "props": [
      {
        "name": "formats",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Formats the person can choose from."
      },
      {
        "name": "state",
        "type": "ExportState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "downloadHref",
        "type": "string",
        "default": "undefined",
        "description": "Where the finished export can be downloaded. Shown when ready."
      },
      {
        "name": "expires",
        "type": "string",
        "default": "undefined",
        "description": "Expiry text for the download link."
      },
      {
        "name": "onRequest",
        "type": "(format: string) => void",
        "default": "undefined",
        "description": "Called with the chosen format when a request is made."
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
    "slug": "account-deletion-flow",
    "name": "AccountDeletionFlow",
    "description": "Three-step account deletion with a typed confirmation.",
    "usage": "import { AccountDeletionFlow } from \"@goatui/react\";\n\n<AccountDeletionFlow />",
    "propsTitle": "AccountDeletionFlow",
    "props": [
      {
        "name": "confirmText",
        "type": "string",
        "default": "undefined",
        "description": "Text the person must type to confirm. Default \"DELETE\"."
      },
      {
        "name": "consequences",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "What will be removed, one line each."
      },
      {
        "name": "graceDays",
        "type": "number",
        "default": "undefined",
        "description": "Days before data is removed for good. Shown in the final message."
      },
      {
        "name": "onConfirm",
        "type": "() => void",
        "default": "undefined",
        "description": "Called when deletion is confirmed."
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
    "slug": "consent-receipt-row",
    "name": "ConsentReceiptRow",
    "description": "Consent decision record with Withdraw.",
    "usage": "import { ConsentReceiptRow } from \"@goatui/react\";\n\n<ConsentReceiptRow purpose={purpose} />",
    "propsTitle": "ConsentReceiptRow",
    "props": [
      {
        "name": "purpose",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "granted",
        "type": "boolean",
        "default": "required",
        "description": "What was decided."
      },
      {
        "name": "time",
        "type": "string",
        "default": "required",
        "description": "When it happened, as display text."
      },
      {
        "name": "source",
        "type": "string",
        "default": "undefined",
        "description": "Where it happened, for example \"Cookie banner\" or \"Settings\"."
      },
      {
        "name": "receiptId",
        "type": "string",
        "default": "undefined",
        "description": "Receipt id for support."
      },
      {
        "name": "onWithdraw",
        "type": "() => void",
        "default": "undefined",
        "description": "Shown while granted. Withdrawing calls this and flips the row."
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
    "slug": "age-gate-dialog",
    "name": "AgeGateDialog",
    "description": "Age gate dialog that cannot be dismissed without answering.",
    "usage": "import { AgeGateDialog } from \"@goatui/react\";\n\n<AgeGateDialog />",
    "propsTitle": "AgeGateDialog",
    "props": [
      {
        "name": "minAge",
        "type": "number",
        "default": "undefined",
        "description": "Minimum age. Default 18."
      },
      {
        "name": "onResult",
        "type": "(allowed: boolean) => void",
        "default": "undefined",
        "description": "Called with true when the person meets the age."
      },
      {
        "name": "exitHref",
        "type": "string",
        "default": "undefined",
        "description": "Where to send people who do not meet the age."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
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
    "slug": "accessibility-statement",
    "name": "AccessibilityStatement",
    "description": "Accessibility statement with conformance, issues and contact.",
    "usage": "import { AccessibilityStatement } from \"@goatui/react\";\n\n<AccessibilityStatement standard={standard} />",
    "propsTitle": "AccessibilityStatement",
    "props": [
      {
        "name": "standard",
        "type": "string",
        "default": "required",
        "description": "Standard targeted, for example \"WCAG 2.2 AA\"."
      },
      {
        "name": "conformance",
        "type": "\"full\" | \"partial\" | \"none\"",
        "default": "required",
        "description": "Conformance level in words: full, partial or none."
      },
      {
        "name": "reviewed",
        "type": "string",
        "default": "required",
        "description": "Date of the last review as display text."
      },
      {
        "name": "issues",
        "type": "readonly KnownIssue[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "contactEmail",
        "type": "string",
        "default": "required",
        "description": "Contact for feedback."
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
    "slug": "policy-changelog",
    "name": "PolicyChangelog",
    "description": "Policy version history with New markers.",
    "usage": "import { PolicyChangelog } from \"@goatui/react\";\n\n<PolicyChangelog versions={versions} />",
    "propsTitle": "PolicyChangelog",
    "props": [
      {
        "name": "versions",
        "type": "readonly PolicyVersion[]",
        "default": "required",
        "description": "Versions, newest first."
      },
      {
        "name": "acceptedVersion",
        "type": "string",
        "default": "undefined",
        "description": "Version the person last accepted. Newer ones are marked New."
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
    "slug": "dpa-signing-card",
    "name": "DpaSigningCard",
    "description": "DPA signing card gated on name, title and authority.",
    "usage": "import { DpaSigningCard } from \"@goatui/react\";\n\n<DpaSigningCard documentHref={documentHref} />",
    "propsTitle": "DpaSigningCard",
    "props": [
      {
        "name": "documentHref",
        "type": "string",
        "default": "required",
        "description": "Link to the agreement text."
      },
      {
        "name": "version",
        "type": "string",
        "default": "required",
        "description": "Version label of the agreement."
      },
      {
        "name": "onSign",
        "type": "(sig: DpaSignature) => void",
        "default": "undefined",
        "description": "Called with the signer details on Sign."
      },
      {
        "name": "signed",
        "type": "DpaSignature",
        "default": "undefined",
        "description": "Already signed. Shows the record instead of the form."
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
    "slug": "region-selector",
    "name": "RegionSelector",
    "description": "Data residency picker with keyboard support and a move warning.",
    "usage": "import { RegionSelector } from \"@goatui/react\";\n\n<RegionSelector regions={regions} />",
    "propsTitle": "RegionSelector",
    "props": [
      {
        "name": "regions",
        "type": "readonly DataRegion[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "warnOnChange",
        "type": "boolean",
        "default": "undefined",
        "description": "Warns that changing region moves existing data. Default true."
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
