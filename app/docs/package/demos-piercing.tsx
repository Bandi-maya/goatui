"use client";

import * as React from "react";
import {
  PiercingHealingRow, PiercingConsentRow, PiercingPouchesRow, PiercingSporeRow, PiercingEarRow, PiercingAftercheckRow, PiercingGaugeRow, PiercingLengthsRow, PiercingWipesRow, PiercingSitesRow, PiercingRoomsRow, PiercingAgeRow,
} from "@goatui/react";

export const PIERCING_DEMOS: Record<string, () => React.ReactElement> = {
  "piercing-healing-row": () => <PiercingHealingRow weeks={6} usual={12} />,
  "piercing-consent-row": () => <PiercingConsentRow steps={[{ id: "a", label: "Form", signed: true }, { id: "b", label: "Risks", signed: true }, { id: "c", label: "ID", signed: true }, { id: "d", label: "Parent", signed: false }]} />,
  "piercing-pouches-row": () => <PiercingPouchesRow ready={14} used={3} />,
  "piercing-spore-row": () => <PiercingSporeRow weeks={[{ id: "a", label: "Wk 1", pass: true }, { id: "b", label: "Wk 2", pass: true }, { id: "c", label: "Wk 3", pass: false }, { id: "d", label: "Wk 4", pass: true }, { id: "e", label: "Wk 5", pass: true }, { id: "f", label: "Wk 6", pass: true }]} />,
  "piercing-ear-row": () => <PiercingEarRow spots={[{ id: "a", place: "lobe", booked: true }, { id: "b", place: "helix", booked: true }, { id: "c", place: "tragus", booked: false }, { id: "d", place: "conch", booked: false }, { id: "e", place: "daith", booked: true }, { id: "f", place: "rook", booked: false }]} />,
  "piercing-aftercheck-row": () => <PiercingAftercheckRow checks={[{ id: "a", label: "2 wk", done: true }, { id: "b", label: "6 wk", done: true }, { id: "c", label: "12 wk", done: false }]} />,
  "piercing-gauge-row": () => <PiercingGaugeRow gauge={16} mm={1.2} />,
  "piercing-lengths-row": () => <PiercingLengthsRow sizes={[{ id: "a", label: "6 mm", bars: 4 }, { id: "b", label: "8 mm", bars: 8 }, { id: "c", label: "10 mm", bars: 5 }, { id: "d", label: "12 mm", bars: 2 }]} />,
  "piercing-wipes-row": () => <PiercingWipesRow wipes={[{ id: "a", label: "9:30", hour: 9.5 }, { id: "b", label: "11:00", hour: 11 }, { id: "c", label: "12:30", hour: 12.5 }, { id: "d", label: "13:15", hour: 13.25 }, { id: "e", label: "14:00", hour: 14 }]} />,
  "piercing-sites-row": () => <PiercingSitesRow sites={[{ id: "a", label: "Lobe", done: true }, { id: "b", label: "Helix", done: true }, { id: "c", label: "Tragus", done: true }, { id: "d", label: "Conch", done: false }, { id: "e", label: "Rook", done: false }]} />,
  "piercing-rooms-row": () => <PiercingRoomsRow rooms={[{ id: "a", label: "Room 1", state: "free" }, { id: "b", label: "Room 2", state: "in use" }, { id: "c", label: "Room 3", state: "cleaning" }]} />,
  "piercing-age-row": () => <PiercingAgeRow age={17} minimum={16} />,
};
