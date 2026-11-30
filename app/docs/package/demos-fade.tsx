"use client";

import * as React from "react";
import {
  FadeWalkInRow, FadeBarberRow, FadeServiceRow, FadeDayRow, FadeStyleRow, FadeCycleRow, FadeDepositRow, FadeProductRow, FadeBehindRow, FadeMissRow, FadeGradeRow, FadeRebookRow,
} from "@goatui/react";

export const FADE_DEMOS: Record<string, () => React.ReactElement> = {
  "fade-walk-in-row": () => <FadeWalkInRow ticket={17} nowServing={14} waitMinutes={25} />,
  "fade-barber-row": () => <FadeBarberRow defaultSelected="a" barbers={[{ id: "a", name: "Dev Anand", specialty: "Skin fades", nextFree: "10:30", open: true }, { id: "b", name: "Lena Ortiz", specialty: "Scissor cuts", open: false }, { id: "c", name: "Marcus Bell", specialty: "Beards and shaves", nextFree: "11:15", open: true }]} />,
  "fade-service-row": () => <FadeServiceRow defaultSelected="a" services={[{ id: "a", name: "Skin fade", minutes: 45, price: 30, open: true }, { id: "b", name: "Beard trim", minutes: 20, price: 15, open: true }, { id: "c", name: "Hot towel shave", minutes: 30, price: 25, open: false }]} />,
  "fade-day-row": () => <FadeDayRow dayStart={9} dayEnd={18} blocks={[{ id: "a", start: 9, end: 9.75, label: "Skin fade", kind: "booking" }, { id: "b", start: 10.5, end: 11, label: "Beard trim", kind: "booking" }, { id: "c", start: 13, end: 13.5, label: "Lunch", kind: "break" }, { id: "d", start: 14, end: 15, label: "Cut and beard", kind: "booking" }]} />,
  "fade-style-row": () => <FadeStyleRow lastCut="12 Oct" notes={[{ id: "a", part: "Sides", setting: "Grade 2 blended up" }, { id: "b", part: "Top", setting: "3 cm, textured" }, { id: "c", part: "Neckline", setting: "Tapered" }]} />,
  "fade-cycle-row": () => <FadeCycleRow weeksSince={3} cycleWeeks={4} />,
  "fade-deposit-row": () => <FadeDepositRow price={30} deposit={10} paid />,
  "fade-product-row": () => <FadeProductRow products={[{ id: "a", name: "Matte clay", price: 14, left: 6 }, { id: "b", name: "Beard oil", price: 12, left: 1 }, { id: "c", name: "Pomade", price: 13, left: 0 }]} />,
  "fade-behind-row": () => <FadeBehindRow booked="14:00" expected="14:10" minutesBehind={10} />,
  "fade-miss-row": () => <FadeMissRow missed={1} allowed={3} />,
  "fade-grade-row": () => <FadeGradeRow defaultSelected="b" grades={[{ id: "a", label: "Grade 1", mm: 3 }, { id: "b", label: "Grade 2", mm: 6 }, { id: "c", label: "Grade 4", mm: 12 }, { id: "d", label: "Grade 6", mm: 18 }]} />,
  "fade-rebook-row": () => <FadeRebookRow defaultSelected="a" options={[{ id: "a", weeks: 3, date: "Thu 14 Nov", open: true }, { id: "b", weeks: 4, date: "Thu 21 Nov", open: false }, { id: "c", weeks: 5, date: "Thu 28 Nov", open: true }]} />,
};
