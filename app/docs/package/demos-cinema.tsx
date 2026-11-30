"use client";

import * as React from "react";
import {
  AccessibleScreeningRow, AgeRatingNoteRow, AuditoriumRow, ConcessionComboRow, ExchangeWindowRow, GiftCardBalanceRow,
  GroupBookingDiscountRow, PointsEarnRow, SeatTierPriceRow, ShowingStatusRow, ShowtimeFormatRow, TrailerStartNoteRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const CINEMA_DEMOS: Record<string, () => React.ReactElement> = {
  "showtime-format-row": () => <ShowtimeFormatRow time="19:30" defaultSelected="2d" formats={[{ id: "2d", label: "Standard 2D" }, { id: "3d", label: "3D", extra: 3, note: "Glasses included" }, { id: "big", label: "Large screen", extra: 4.5, note: "Reserved seating" }]} />,
  "seat-tier-price-row": () => <SeatTierPriceRow defaultSelected="std" tiers={[{ id: "std", name: "Standard", price: 11, left: 42 }, { id: "prem", name: "Premium recliner", price: 16, left: 3 }, { id: "front", name: "Front row", price: 8, left: 0 }]} />,
  "concession-combo-row": () => <div className={W}><ConcessionComboRow name="Date night combo" contents={["Large popcorn", "Two small drinks"]} price={14.5} defaultQuantity={2} /><ConcessionComboRow name="Kids combo" contents={["Small popcorn", "Juice", "Sweets"]} price={8} /></div>,
  "age-rating-note-row": () => <div className={W}><AgeRatingNoteRow film="Harbour Lights" rating="12A" descriptor="Moderate threat, infrequent strong language" entry="Under 12s must be with an adult" /><AgeRatingNoteRow film="Pip and the Paper Boat" rating="U" descriptor="Very mild peril" /></div>,
  "auditorium-row": () => <AuditoriumRow name="Screen 4" seats={186} screen="18 m wide" sound="Surround sound" level="Level 2" tags={["Recliners", "Large screen"]} />,
  "points-earn-row": () => <div className={W}><PointsEarnRow spend={34.5} rate={2} bonus={20} balance={480} /><PointsEarnRow spend={0} rate={2} /></div>,
  "trailer-start-note-row": () => <TrailerStartNoteRow showtime="19:30" trailerMinutes={20} filmStarts="about 19:50" note="Doors open 20 minutes before" />,
  "accessible-screening-row": () => <AccessibleScreeningRow film="Harbour Lights" time="Sat 20:00" spaces={2} features={[{ label: "Captions", available: true }, { label: "Audio description", available: false }, { label: "Step free access", available: true }]} />,
  "group-booking-discount-row": () => <div className={W}><GroupBookingDiscountRow seats={5} minSeats={4} percent={15} price={10} /><GroupBookingDiscountRow seats={3} minSeats={4} percent={15} price={10} /></div>,
  "gift-card-balance-row": () => <div className={W}><GiftCardBalanceRow card="Card ending 4821" balance={40} orderTotal={28.5} expires="Expires 31 Dec" /><GiftCardBalanceRow card="Card ending 1177" balance={10} orderTotal={28.5} /><GiftCardBalanceRow card="Card ending 0932" balance={25} /></div>,
  "showing-status-row": () => <div className={W}><ShowingStatusRow film="Harbour Lights" state="now-showing" date="Thu 2 Oct" onBook={() => {}} /><ShowingStatusRow film="The Long Meadow" state="coming-soon" date="Fri 10 Oct" onRemind={() => {}} /></div>,
  "exchange-window-row": () => <div className={W}><ExchangeWindowRow showing="Harbour Lights, Sat 20:00" minutesLeft={95} onExchange={() => {}} onRefund={() => {}} /><ExchangeWindowRow showing="Harbour Lights, Sat 18:00" minutesLeft={20} onExchange={() => {}} onRefund={() => {}} /><ExchangeWindowRow showing="Pip and the Paper Boat, Sat 12:00" minutesLeft={-15} /></div>,
};
