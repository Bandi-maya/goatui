"use client";

import * as React from "react";
import {
  ActivityScheduleRow, BalloonSwatchRow, CakePickupRow, EntertainerBookingRow, GiftTrackerRow, GoodieBagItemRow, GuestAllergyRow,
  PartyBudgetTile, PartyThemeCard, RsvpCountTile, ThankYouStatusRow, VenueWindowRow,
} from "@goatui/react";

export const KIDSPARTY_DEMOS: Record<string, () => React.ReactElement> = {
  "rsvp-count-tile": () => <div className="flex flex-wrap gap-3"><RsvpCountTile invited={16} yes={9} maybe={3} no={1} /><RsvpCountTile invited={10} yes={7} maybe={2} no={1} /></div>,
  "cake-pickup-row": () => <div className="flex w-full max-w-md flex-col gap-2"><CakePickupRow cake="Dinosaur sponge, 12 slices" bakery="Pip's Bakery" pickup="Sat 9:30 am" status="ready" /><CakePickupRow cake="Rainbow cupcakes, 24" bakery="Pip's Bakery" pickup="Sat 9:30 am" status="ordered" /></div>,
  "party-theme-card": () => { const [t, setT] = React.useState("space"); const o = [["space", "Space explorers", "Rockets, stars and a moon bounce", "Ages 4 to 8"], ["pirate", "Pirate treasure hunt", "Maps, chests and a plank walk", "Ages 5 to 9"], ["farm", "Farm friends", "Animal masks and a hay bale hunt", "Ages 2 to 5"]] as const; return <div role="radiogroup" aria-label="Party theme" className="flex flex-wrap gap-3">{o.map(([id, n, d, a]) => <PartyThemeCard key={id} theme={n} note={d} ages={a} chosen={t === id} onClick={() => setT(id)} />)}</div>; },
  "goodie-bag-item-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GoodieBagItemRow item="Bubble wand" perBag={1} bags={12} defaultPacked={4} /><GoodieBagItemRow item="Sticker sheet" perBag={2} bags={12} defaultPacked={12} /></div>,
  "activity-schedule-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ActivityScheduleRow time="2:00 pm" activity="Welcome and name tags" minutes={15} energy="calm" lead="Dad" /><ActivityScheduleRow time="2:15 pm" activity="Pass the parcel" minutes={20} energy="lively" lead="Auntie Jo" /><ActivityScheduleRow time="2:35 pm" activity="Bouncy castle" minutes={45} energy="wild" lead="Everyone" /></div>,
  "venue-window-row": () => <div className="flex w-full max-w-md flex-col gap-2"><VenueWindowRow venue="Maple Community Hall" day="Sat 13 Apr" starts="1:00 pm" setup={30} party={120} cleanup={30} /><VenueWindowRow venue="Riverbank Pavilion" day="Sun 14 Apr" starts="11:00 am" setup={45} party={90} cleanup={45} /></div>,
  "guest-allergy-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GuestAllergyRow guest="Maya R." allergies={[{ name: "Peanuts", severe: true }, { name: "Egg" }]} note="Carries her own pen. Parent will stay." /><GuestAllergyRow guest="Leo T." allergies={[{ name: "Dairy" }]} /><GuestAllergyRow guest="Zara K." allergies={[]} /></div>,
  "thank-you-status-row": () => <div className="flex w-full max-w-md flex-col gap-2"><ThankYouStatusRow guest="Noah P." gift="Dinosaur puzzle" /><ThankYouStatusRow guest="Isla M." gift="Art set" defaultStage="written" /><ThankYouStatusRow guest="Ben O." gift="Football" defaultStage="sent" /></div>,
  "balloon-swatch-row": () => <BalloonSwatchRow defaultValue={["ink", "sun"]} colours={[{ id: "ink", label: "Ink", swatchClassName: "bg-foreground" }, { id: "sun", label: "Sun", swatchClassName: "bg-primary" }, { id: "chalk", label: "Chalk", swatchClassName: "bg-muted" }, { id: "snow", label: "Snow", swatchClassName: "bg-card" }, { id: "rose", label: "Rose", swatchClassName: "bg-destructive" }]} />,
  "party-budget-tile": () => <div className="flex flex-wrap gap-3"><PartyBudgetTile budget={450} spent={312} guests={12} /><PartyBudgetTile budget={300} spent={340} guests={12} /></div>,
  "entertainer-booking-row": () => <div className="flex w-full max-w-md flex-col gap-2"><EntertainerBookingRow entertainer="Magic Marlow" act="Magic show" ages="Ages 4 to 8" when="3:00 pm, 40 min" fee="$180" status="pencilled" needs={["Space for 12 children", "A power socket"]} onAction={() => {}} /><EntertainerBookingRow entertainer="Bubbles and Bo" act="Bubble show" ages="Ages 2 to 5" when="2:30 pm, 30 min" fee="$120" status="confirmed" /></div>,
  "gift-tracker-row": () => <div className="flex w-full max-w-md flex-col gap-2"><GiftTrackerRow gift="Wooden train set" from="Grandma Pat" defaultNoted /><GiftTrackerRow gift="Watercolour paints" from="Isla M." /></div>,
};
