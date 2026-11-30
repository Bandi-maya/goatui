"use client";

import type { ReactNode } from "react";
import { TicketTypeSelector } from "../../../packages/react/src/components/ticket-type-selector";
import { SeatPriceLegend } from "../../../packages/react/src/components/seat-price-legend";
import { AttendeeCheckInRow } from "../../../packages/react/src/components/attendee-check-in-row";
import { QrTicketCard } from "../../../packages/react/src/components/qr-ticket-card";
import { AgendaSessionRow } from "../../../packages/react/src/components/agenda-session-row";
import { SpeakerCard } from "../../../packages/react/src/components/speaker-card";
import { SponsorTierGrid } from "../../../packages/react/src/components/sponsor-tier-grid";
import { DoorsCountdown } from "../../../packages/react/src/components/doors-countdown";
import { WaitlistJoinCardWorker as WaitlistJoinCard } from "../../../packages/react/src/components/waitlist-join-card-worker";
import { VenueInfoCard } from "../../../packages/react/src/components/venue-info-card";
import { BadgePrintPreview } from "../../../packages/react/src/components/badge-print-preview";
import { TicketTransferCard } from "../../../packages/react/src/components/ticket-transfer-card";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;
/** Demo pattern only: not a real QR code and will not scan. Use your own encoder for tickets. */
const demoMatrix = Array.from({ length: 21 }, (_, y) => Array.from({ length: 21 }, (_, x) => { const f = (a: number, b: number) => (x >= a && x < a + 7 && y >= b && y < b + 7 && (x === a || x === a + 6 || y === b || y === b + 6 || (x > a + 1 && x < a + 5 && y > b + 1 && y < b + 5))); return f(0, 0) || f(14, 0) || f(0, 14) || ((x * 7 + y * 13 + x * y) % 5 < 2 && !(x < 8 && y < 8) && !(x > 12 && y < 8) && !(x < 8 && y > 12)); }));
const dt = Date.now() + 3 * 3600 * 1000 + 25 * 60 * 1000;

/** Live examples for the events docs pages. */
export const EVENTS_DEMOS: Record<string, () => ReactNode> = {
  "ticket-type-selector": () => box(<TicketTypeSelector types={[{ id: "ga", name: "General", price: 49, description: "Entry to all talks" }, { id: "vip", name: "VIP", price: 149, remaining: 6 }, { id: "stu", name: "Student", price: 19, remaining: 0 }]} defaultValue={{ ga: 2 }} />),
  "seat-price-legend": () => box(<SeatPriceLegend sections={[{ id: "f", name: "Floor", price: 120, color: "#1f9d55" }, { id: "m", name: "Mezzanine", price: 85, color: "#2563eb" }, { id: "b", name: "Balcony", price: 45, color: "#d97706", available: 0 }]} />),
  "attendee-check-in-row": () => box(<div className="space-y-2"><AttendeeCheckInRow name="Ana Ruiz" ticket="VIP" email="ana@example.com" /><AttendeeCheckInRow name="Bo Chen" ticket="General" defaultCheckedIn time="09:42" /></div>),
  "qr-ticket-card": () => <div className="mx-auto w-fit"><QrTicketCard event="Goat Conf 2027" holder="Ana Ruiz" ticketType="VIP" code="GC-7F3A-91" when="12 Mar, 09:00" where="Hall 2" matrix={demoMatrix} /><p className="mt-2 text-center text-xs text-muted-foreground">Demo pattern, not scannable.</p></div>,
  "agenda-session-row": () => box(<div className="space-y-2"><AgendaSessionRow title="Designing for slow networks" time="10:30 to 11:15" room="Room A" speaker="Ana Ruiz" track="Design" trackColor="#2563eb" /><AgendaSessionRow title="Scaling a queue" time="11:30 to 12:15" room="Room B" speaker="Bo Chen" track="Engineering" trackColor="#1f9d55" defaultSaved /></div>),
  "speaker-card": () => box(<SpeakerCard name="Ana Ruiz" role="Head of design, Acme" bio="Ana has led design systems at three scale-ups and writes about accessible interfaces. She teaches a monthly workshop on inclusive component design." talks={["Designing for slow networks"]} links={[{ label: "Website", href: "#" }]} />),
  "sponsor-tier-grid": () => box(<SponsorTierGrid tiers={[{ id: "g", name: "Gold", sponsors: [{ id: "1", name: "Acme Cloud" }, { id: "2", name: "Northwind" }] }, { id: "s", name: "Silver", sponsors: [{ id: "3", name: "Globex" }, { id: "4", name: "Initech" }, { id: "5", name: "Umbrella" }] }, { id: "b", name: "Bronze", sponsors: [{ id: "6", name: "Hooli" }, { id: "7", name: "Soylent" }, { id: "8", name: "Stark" }, { id: "9", name: "Wayne" }] }]} />),
  "doors-countdown": () => <div className="mx-auto w-fit"><DoorsCountdown doors={dt} /></div>,
  "waitlist-join-card": () => box(<WaitlistJoinCard event="Goat Conf 2027" waiting={134} />),
  "venue-info-card": () => box(<VenueInfoCard name="Riverside Hall" address="12 Quay Road, Dublin" mapHref="#" transit="Tram stop Quay, 3 minutes' walk." access={[{ id: "a", label: "Step-free entrance", detail: "Side door on Quay Road, ramp.", available: true }, { id: "b", label: "Hearing loop", detail: "Main hall only.", available: true }, { id: "c", label: "Quiet room", detail: "Not offered this year.", available: false }]} />),
  "badge-print-preview": () => box(<BadgePrintPreview name="Ana Ruiz" role="Head of design" organization="Acme" event="Goat Conf 2027" badgeType="Speaker" onPrint={() => {}} />),
  "ticket-transfer-card": () => box(<TicketTransferCard ticket="GC-7F3A-91" event="Goat Conf 2027" />),
};
