import type { ComponentDoc } from "./components-data";

/** Docs entries for the events and ticketing family, spread at the end of COMPONENT_DOCS. */
export const EVENTS_DOCS: ComponentDoc[] = [
  {
    "slug": "ticket-type-selector",
    "name": "TicketTypeSelector",
    "description": "Ticket quantities with stock limits and a running total.",
    "usage": "import { TicketTypeSelector } from \"@goatui/react\";\n\n<TicketTypeSelector types={types} />",
    "propsTitle": "TicketTypeSelector",
    "props": [
      {
        "name": "types",
        "type": "readonly TicketType[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "Record<string, number>",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "Record<string, number>",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onChange",
        "type": "(value: Record<string, number>, total: number) => void",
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
    "slug": "seat-price-legend",
    "name": "SeatPriceLegend",
    "description": "Seat section price key with highlight.",
    "usage": "import { SeatPriceLegend } from \"@goatui/react\";\n\n<SeatPriceLegend sections={sections} />",
    "propsTitle": "SeatPriceLegend",
    "props": [
      {
        "name": "sections",
        "type": "readonly SeatSection[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "activeId",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onActiveChange",
        "type": "(id: string | undefined) => void",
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
    "slug": "attendee-check-in-row",
    "name": "AttendeeCheckInRow",
    "description": "Attendee row with a check-in switch.",
    "usage": "import { AttendeeCheckInRow } from \"@goatui/react\";\n\n<AttendeeCheckInRow name={name} />",
    "propsTitle": "AttendeeCheckInRow",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "ticket",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "email",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "checkedIn",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultCheckedIn",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "time",
        "type": "string",
        "default": "undefined",
        "description": "Time shown after check-in, for example \"09:42\"."
      },
      {
        "name": "onCheckedInChange",
        "type": "(checkedIn: boolean) => void",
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
    "slug": "qr-ticket-card",
    "name": "QrTicketCard",
    "description": "Entry ticket that draws a supplied QR matrix.",
    "usage": "import { QrTicketCard } from \"@goatui/react\";\n\n<QrTicketCard event={event} />",
    "propsTitle": "QrTicketCard",
    "props": [
      {
        "name": "event",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "holder",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "ticketType",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "code",
        "type": "string",
        "default": "required",
        "description": "Printed under the code and used as its accessible name."
      },
      {
        "name": "when",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "where",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "matrix",
        "type": "readonly (readonly boolean[])[]",
        "default": "undefined",
        "description": "Dark modules as true. Make it with your own QR encoder; this component only draws it."
      },
      {
        "name": "used",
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
    "slug": "agenda-session-row",
    "name": "AgendaSessionRow",
    "description": "Session row with track stripe and Save.",
    "usage": "import { AgendaSessionRow } from \"@goatui/react\";\n\n<AgendaSessionRow title={title} />",
    "propsTitle": "AgendaSessionRow",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "time",
        "type": "string",
        "default": "required",
        "description": "For example \"10:30 to 11:15\"."
      },
      {
        "name": "room",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "speaker",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "track",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "trackColor",
        "type": "string",
        "default": "required",
        "description": "Any CSS color for the track stripe. The track name is always written too."
      },
      {
        "name": "saved",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultSaved",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSavedChange",
        "type": "(saved: boolean) => void",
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
    "slug": "speaker-card",
    "name": "SpeakerCard",
    "description": "Speaker profile with foldable bio.",
    "usage": "import { SpeakerCard } from \"@goatui/react\";\n\n<SpeakerCard name={name} />",
    "propsTitle": "SpeakerCard",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "role",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "bio",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "photoSrc",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "talks",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "links",
        "type": "readonly SpeakerLink[]",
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
    "slug": "sponsor-tier-grid",
    "name": "SponsorTierGrid",
    "description": "Sponsors grouped by tier.",
    "usage": "import { SponsorTierGrid } from \"@goatui/react\";\n\n<SponsorTierGrid tiers={tiers} />",
    "propsTitle": "SponsorTierGrid",
    "props": [
      {
        "name": "tiers",
        "type": "readonly SponsorTier[]",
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
  },
  {
    "slug": "doors-countdown",
    "name": "DoorsCountdown",
    "description": "Countdown to doors.",
    "usage": "import { DoorsCountdown } from \"@goatui/react\";\n\n<DoorsCountdown doors={doors} />",
    "propsTitle": "DoorsCountdown",
    "props": [
      {
        "name": "doors",
        "type": "Date | number",
        "default": "required",
        "description": "Door time as a Date or epoch ms."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "now",
        "type": "() => number",
        "default": "undefined",
        "description": "Clock in ms; defaults to Date.now. For tests and server time."
      },
      {
        "name": "onDoorsOpen",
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
    "slug": "waitlist-join-card",
    "name": "WaitlistJoinCard",
    "description": "Waitlist form with email validation.",
    "usage": "import { WaitlistJoinCard } from \"@goatui/react\";\n\n<WaitlistJoinCard event={event} />",
    "propsTitle": "WaitlistJoinCard",
    "props": [
      {
        "name": "event",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "waiting",
        "type": "number",
        "default": "undefined",
        "description": "Current waitlist length, shown as context."
      },
      {
        "name": "maxQuantity",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onJoin",
        "type": "(entry: { email: string; quantity: number }) => void",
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
    "slug": "venue-info-card",
    "name": "VenueInfoCard",
    "description": "Venue address and access notes in words.",
    "usage": "import { VenueInfoCard } from \"@goatui/react\";\n\n<VenueInfoCard name={name} />",
    "propsTitle": "VenueInfoCard",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "address",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "mapHref",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "access",
        "type": "readonly AccessNote[]",
        "default": "required",
        "description": "Step-free entrance, hearing loop, quiet room and so on."
      },
      {
        "name": "transit",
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
    "slug": "badge-print-preview",
    "name": "BadgePrintPreview",
    "description": "Badge preview with size and copies.",
    "usage": "import { BadgePrintPreview } from \"@goatui/react\";\n\n<BadgePrintPreview name={name} />",
    "propsTitle": "BadgePrintPreview",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "organization",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "role",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "event",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "badgeType",
        "type": "string",
        "default": "undefined",
        "description": "Short accent text such as \"Speaker\"."
      },
      {
        "name": "onPrint",
        "type": "(options: { size: BadgeSize; copies: number }) => void",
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
    "slug": "ticket-transfer-card",
    "name": "TicketTransferCard",
    "description": "Ticket transfer with confirm and cancel.",
    "usage": "import { TicketTransferCard } from \"@goatui/react\";\n\n<TicketTransferCard ticket={ticket} />",
    "propsTitle": "TicketTransferCard",
    "props": [
      {
        "name": "ticket",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "event",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onTransfer",
        "type": "(to: { email: string; name?: string }) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCancel",
        "type": "() => void",
        "default": "undefined",
        "description": "Called when a pending transfer is cancelled."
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
