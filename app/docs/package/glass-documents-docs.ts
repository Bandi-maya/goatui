import type { ComponentDoc } from "./components-data";

/** Docs entries for the document and print family, spread at the end of COMPONENT_DOCS. */
export const DOCUMENTS_DOCS: ComponentDoc[] = [
  {
    "slug": "invoice-sheet",
    "name": "InvoiceSheet",
    "description": "Invoice document with computed subtotal, discount, tax and total plus Print.",
    "usage": "import { InvoiceSheet } from \"@goatui/react\";\n\n<InvoiceSheet number={number} />",
    "propsTitle": "InvoiceSheet",
    "props": [
      {
        "name": "number",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "issued",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "due",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "from",
        "type": "{ name: string; address?: string }",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "to",
        "type": "{ name: string; address?: string }",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "lines",
        "type": "readonly InvoiceLine[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "taxRate",
        "type": "number",
        "default": "undefined",
        "description": "Tax rate as a fraction, for example 0.18. Default 0."
      },
      {
        "name": "discount",
        "type": "number",
        "default": "undefined",
        "description": "Flat discount in currency units. Default 0."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "notes",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPrint",
        "type": "() => void",
        "default": "undefined",
        "description": "Called by Print. Defaults to window.print."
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
    "slug": "receipt-slip",
    "name": "ReceiptSlip",
    "description": "Till-style receipt with computed totals and Print.",
    "usage": "import { ReceiptSlip } from \"@goatui/react\";\n\n<ReceiptSlip merchant={merchant} />",
    "propsTitle": "ReceiptSlip",
    "props": [
      {
        "name": "merchant",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "date",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "items",
        "type": "readonly ReceiptItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "taxRate",
        "type": "number",
        "default": "undefined",
        "description": "Tax rate as a fraction. Default 0."
      },
      {
        "name": "payment",
        "type": "string",
        "default": "undefined",
        "description": "Payment method line, for example \"Visa ending 4242\"."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPrint",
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
    "slug": "resume-page",
    "name": "ResumePage",
    "description": "One-page resume with headed sections and skills.",
    "usage": "import { ResumePage } from \"@goatui/react\";\n\n<ResumePage name={name} />",
    "propsTitle": "ResumePage",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "headline",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "contact",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Contact items such as email, phone and city."
      },
      {
        "name": "summary",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "sections",
        "type": "readonly ResumeSection[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "skills",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Skills shown as a plain list."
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
    "slug": "report-cover",
    "name": "ReportCover",
    "description": "Report cover page with title block and meta line.",
    "usage": "import { ReportCover } from \"@goatui/react\";\n\n<ReportCover title={title} />",
    "propsTitle": "ReportCover",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "subtitle",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "author",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "date",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Short label such as a department or confidentiality level."
      },
      {
        "name": "aspect",
        "type": "number",
        "default": "undefined",
        "description": "Page aspect, width over height. Default A4 (0.707)."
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
    "slug": "letter-template",
    "name": "LetterTemplate",
    "description": "Formal letter layout with sender, recipient, subject and sign-off.",
    "usage": "import { LetterTemplate } from \"@goatui/react\";\n\n<LetterTemplate sender={sender} />",
    "propsTitle": "LetterTemplate",
    "props": [
      {
        "name": "sender",
        "type": "{ name: string; address?: string }",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "recipient",
        "type": "{ name: string; address?: string }",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "date",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "subject",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "salutation",
        "type": "string",
        "default": "undefined",
        "description": "Salutation. Default \"Dear {recipient name},\"."
      },
      {
        "name": "paragraphs",
        "type": "readonly string[]",
        "default": "required",
        "description": "Body paragraphs."
      },
      {
        "name": "closing",
        "type": "string",
        "default": "undefined",
        "description": "Closing such as \"Sincerely,\". Default \"Sincerely,\"."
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
    "slug": "pdf-toolbar",
    "name": "PdfToolbar",
    "description": "Viewer toolbar with page jump, zoom steps, Download and Print.",
    "usage": "import { PdfToolbar } from \"@goatui/react\";\n\n<PdfToolbar pageCount={pageCount} />",
    "propsTitle": "PdfToolbar",
    "props": [
      {
        "name": "pageCount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "page",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultPage",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPageChange",
        "type": "(page: number) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "zoom",
        "type": "number",
        "default": "undefined",
        "description": "Zoom in percent."
      },
      {
        "name": "defaultZoom",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onZoomChange",
        "type": "(zoom: number) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "minZoom",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "maxZoom",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onDownload",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPrint",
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
    "slug": "page-thumbnail-strip",
    "name": "PageThumbnailStrip",
    "description": "Page thumbnails with keyboard selection.",
    "usage": "import { PageThumbnailStrip } from \"@goatui/react\";\n\n<PageThumbnailStrip pages={pages} />",
    "propsTitle": "PageThumbnailStrip",
    "props": [
      {
        "name": "pages",
        "type": "readonly PageThumbnail[]",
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
        "name": "orientation",
        "type": "\"horizontal\" | \"vertical\"",
        "default": "undefined",
        "description": "Layout direction. Default horizontal."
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
    "slug": "annotation-pins",
    "name": "AnnotationPins",
    "description": "Comment pins over any content with resolve and delete.",
    "usage": "import { AnnotationPins } from \"@goatui/react\";\n\n<AnnotationPins />",
    "propsTitle": "AnnotationPins",
    "props": [
      {
        "name": "pins",
        "type": "readonly AnnotationPin[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultPins",
        "type": "readonly AnnotationPin[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPinsChange",
        "type": "(pins: AnnotationPin[]) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "default": "required",
        "description": "The content being annotated."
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
    "slug": "signature-block",
    "name": "SignatureBlock",
    "description": "Typed or drawn signature with Apply and Clear.",
    "usage": "import { SignatureBlock } from \"@goatui/react\";\n\n<SignatureBlock signer={signer} />",
    "propsTitle": "SignatureBlock",
    "props": [
      {
        "name": "signer",
        "type": "string",
        "default": "required",
        "description": "Signer name printed under the line."
      },
      {
        "name": "onChange",
        "type": "(sig: SignatureValue | null) => void",
        "default": "undefined",
        "description": "Called with the signature when Apply is pressed, and with null on Clear."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Label above the line. Default \"Signature\"."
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
    "slug": "watermark-overlay",
    "name": "WatermarkOverlay",
    "description": "Repeating diagonal watermark that ignores pointer events.",
    "usage": "import { WatermarkOverlay } from \"@goatui/react\";\n\n<WatermarkOverlay text={text} />",
    "propsTitle": "WatermarkOverlay",
    "props": [
      {
        "name": "text",
        "type": "string",
        "default": "required",
        "description": "Watermark text, for example \"DRAFT\"."
      },
      {
        "name": "opacity",
        "type": "number",
        "default": "undefined",
        "description": "Opacity from 0 to 1. Default 0.12."
      },
      {
        "name": "angle",
        "type": "number",
        "default": "undefined",
        "description": "Rotation in degrees. Default -30."
      },
      {
        "name": "visible",
        "type": "boolean",
        "default": "undefined",
        "description": "Hides the watermark when false. Default true."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "default": "required",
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
  }
];
