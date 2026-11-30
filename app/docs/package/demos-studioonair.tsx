"use client";

import * as React from "react";
import {
  StudioonairMicsRow, StudioonairCallersRow, StudioonairJinglesRow, StudioonairRundownRow, StudioonairSponsorsRow, StudioonairTextsRow, StudioonairGuestsRow, StudioonairLogsheetRow, StudioonairBulletinRow, StudioonairLinksRow, StudioonairAudienceRow, StudioonairHandoverRow,
} from "@goatui/react";

export const STUDIOONAIR_DEMOS: Record<string, () => React.ReactElement> = {
  "studioonair-mics-row": () => <StudioonairMicsRow mics={[{ id: "a", label: "Host", muted: false }, { id: "b", label: "Guest 1", muted: false }, { id: "c", label: "Guest 2", muted: true }, { id: "d", label: "Phone", muted: true }]} />,
  "studioonair-callers-row": () => <StudioonairCallersRow callers={[{ id: "a", label: "Ravi" }, { id: "b", label: "Meena" }, { id: "c", label: "Joe" }]} />,
  "studioonair-jingles-row": () => <StudioonairJinglesRow pads={[{ id: "a", label: "Intro", played: true }, { id: "b", label: "Sting", played: true }, { id: "c", label: "Bed", played: true }, { id: "d", label: "Time", played: false }, { id: "e", label: "News", played: false }, { id: "f", label: "Out", played: false }, { id: "g", label: "Ad", played: false }, { id: "h", label: "Quiz", played: false }]} />,
  "studioonair-rundown-row": () => <StudioonairRundownRow segments={[{ id: "a", label: "Open", minutes: 6 }, { id: "b", label: "Interview", minutes: 15 }, { id: "c", label: "News", minutes: 5 }, { id: "d", label: "Close", minutes: 12 }]} live="b" />,
  "studioonair-sponsors-row": () => <StudioonairSponsorsRow sponsors={[{ id: "a", label: "Bakery", aired: 3, owed: 4 }, { id: "b", label: "Garage", aired: 2, owed: 6 }, { id: "c", label: "Florist", aired: 2, owed: 2 }]} />,
  "studioonair-texts-row": () => <StudioonairTextsRow fresh={3} read={6} />,
  "studioonair-guests-row": () => <StudioonairGuestsRow guests={[{ id: "a", label: "Asha", arrived: true }, { id: "b", label: "Ben", arrived: true }, { id: "c", label: "Cleo", arrived: false }]} />,
  "studioonair-logsheet-row": () => <StudioonairLogsheetRow filed={14} due={20} />,
  "studioonair-bulletin-row": () => <StudioonairBulletinRow items={[{ id: "a", label: "Council vote", seconds: 90 }, { id: "b", label: "Road works", seconds: 70 }, { id: "c", label: "Fete report", seconds: 90 }]} />,
  "studioonair-links-row": () => <StudioonairLinksRow links={[{ id: "a", label: "Town hall", up: true }, { id: "b", label: "Market", up: true }, { id: "c", label: "Stadium", up: true }, { id: "d", label: "Harbour", up: false }]} />,
  "studioonair-audience-row": () => <StudioonairAudienceRow channels={[{ id: "a", label: "FM", listeners: 120 }, { id: "b", label: "Online", listeners: 85 }]} />,
  "studioonair-handover-row": () => <StudioonairHandoverRow outgoing="Sam" incoming="Priya" minutes={12} />,
};
