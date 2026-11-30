"use client";

import * as React from "react";
import {
  BarreRosterRow, BarrePlaceRow, BarreStartRow, BarreInstalmentRow, BarreMusicRow, BarreCardRow, BarreGapRow, BarreContactRow, BarreLateRow, BarreLoadRow, BarreTermRow, BarreMilestoneRow,
} from "@goatui/react";

export const BARRE_DEMOS: Record<string, () => React.ReactElement> = {
  "barre-roster-row": () => <BarreRosterRow defaultHere={["a", "b", "d"]} people={[{ id: "a", name: "Ines Moreau" }, { id: "b", name: "Tara Okafor" }, { id: "c", name: "Lena Voss" }, { id: "d", name: "Mia Chen" }]} />,
  "barre-place-row": () => <BarrePlaceRow places={12} taken={[2, 3, 7, 8, 11]} defaultSelected={5} />,
  "barre-start-row": () => <BarreStartRow minutesToStart={-5} doorMinutes={10} />,
  "barre-instalment-row": () => <BarreInstalmentRow instalments={[{ id: "a", label: "Instalment 1", amount: 60, state: "paid", when: "1 Sep" }, { id: "b", label: "Instalment 2", amount: 60, state: "paid", when: "1 Oct" }, { id: "c", label: "Instalment 3", amount: 60, state: "overdue", when: "1 Nov" }, { id: "d", label: "Instalment 4", amount: 60, state: "due", when: "1 Dec" }]} />,
  "barre-music-row": () => <BarreMusicRow tracks={[12, 14, 10, 16]} classMin={60} />,
  "barre-card-row": () => <BarreCardRow last4="4821" expiryMonth={3} expiryYear={2027} nowMonth={1} nowYear={2027} />,
  "barre-gap-row": () => <BarreGapRow minGap={10} gaps={[{ id: "a", room: "Studio A", minutes: 15 }, { id: "b", room: "Studio B", minutes: 5 }, { id: "c", room: "Studio C", minutes: 10 }]} />,
  "barre-contact-row": () => <BarreContactRow fields={[{ id: "a", label: "Phone", value: "555 0142" }, { id: "b", label: "Email", value: "ines@example.test" }, { id: "c", label: "Emergency contact" }, { id: "d", label: "Address", value: "12 Elm Road" }]} />,
  "barre-late-row": () => <BarreLateRow windowHours={12} cancels={[{ id: "a", name: "Ines Moreau", hours: 30 }, { id: "b", name: "Tara Okafor", hours: 3 }, { id: "c", name: "Lena Voss", hours: 12 }]} />,
  "barre-load-row": () => <BarreLoadRow maxClasses={5} teachers={[{ id: "a", name: "Ana Reyes", classes: 4 }, { id: "b", name: "Sam Brook", classes: 6 }, { id: "c", name: "Priya Nair", classes: 2 }]} />,
  "barre-term-row": () => <BarreTermRow weeks={10} current={5} holidays={[6]} />,
  "barre-milestone-row": () => <BarreMilestoneRow classes={87} milestone={100} />,
};
