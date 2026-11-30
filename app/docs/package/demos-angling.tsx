"use client";

import * as React from "react";
import {
  AnglingConditionsChip, BaitChoiceRow, BiteTimeWindowRow, CatchLogEntryRow, CatchReleaseSizeRow, FishSpeciesIdRow, FishingSpotRatingRow,
  LicenceExpiryChip, PersonalBestTile, RodGearCheckRow, SeasonClosureNoticeRow, TripSplitRow,
} from "@goatui/react";

export const ANGLING_DEMOS: Record<string, () => React.ReactElement> = {
  "catch-log-entry-row": () => <div className="flex w-full max-w-md flex-col gap-2"><CatchLogEntryRow species="Brown trout" lengthCm={38} weightKg={0.9} spot="Alder pool" time="06:40" released onEdit={() => {}} /><CatchLogEntryRow species="Perch" lengthCm={27} spot="Reed bank" time="09:15" released={false} /></div>,
  "bite-time-window-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BiteTimeWindowRow label="Dawn" start="05:30" end="07:30" tide="rising" rating="good" /><BiteTimeWindowRow label="Midday" start="11:00" end="13:00" tide="high" rating="slow" /><BiteTimeWindowRow label="Dusk" start="18:30" end="20:00" tide="falling" rating="fair" /></div>,
  "licence-expiry-chip": () => <div className="flex flex-col items-start gap-2"><LicenceExpiryChip name="Rod licence" daysLeft={120} /><LicenceExpiryChip name="Lake permit" daysLeft={12} /><LicenceExpiryChip name="Salmon tag" daysLeft={-3} /></div>,
  "bait-choice-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BaitChoiceRow bait="Silver spoon" kind="lure" size="7 cm" casts={8} bites={3} defaultSelected /><BaitChoiceRow bait="Red worm" kind="live" casts={12} bites={5} /></div>,
  "fishing-spot-rating-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FishingSpotRatingRow spot="Alder pool" rating={5} visits={9} note="shade after noon" /><FishingSpotRatingRow spot="Stone weir" rating={2} visits={2} /></div>,
  "personal-best-tile": () => <PersonalBestTile species="Brown trout" lengthCm={52} weightKg={1.8} date="Sat 14 Jun" spot="Alder pool" previousCm={48} />,
  "catch-release-size-row": () => <div className="flex w-full max-w-md flex-col gap-2"><CatchReleaseSizeRow species="Brown trout" lengthCm={38} minCm={30} maxCm={45} /><CatchReleaseSizeRow species="Pike" lengthCm={52} minCm={60} /><CatchReleaseSizeRow species="Brown trout" lengthCm={50} minCm={30} maxCm={45} /></div>,
  "rod-gear-check-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RodGearCheckRow item="Spinning rod" detail="Guides clear, reel spools smoothly" defaultReady /><RodGearCheckRow item="Main line" detail="No nicks in the last 2 m" /></div>,
  "angling-conditions-chip": () => <div className="flex flex-col items-start gap-2"><AnglingConditionsChip tempC={16} windKph={9} rain={false} /><AnglingConditionsChip tempC={12} windKph={22} rain /><AnglingConditionsChip tempC={10} windKph={38} rain={false} /></div>,
  "trip-split-row": () => <div className="flex w-full max-w-md flex-col gap-2"><TripSplitRow item="Boat hire" total={72} currency="$" people={["Maya", "Ravi", "Tom", "Ana"]} /><TripSplitRow item="Bait and ice" total={19.5} currency="$" people={["Maya", "Ravi"]} /></div>,
  "fish-species-id-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FishSpeciesIdRow name="Brown trout" latinName="Salmo trutta" confidence={91} features={["Red-spotted flank", "Square tail"]} onConfirm={() => {}} /><FishSpeciesIdRow name="Grayling" latinName="Thymallus thymallus" confidence={58} features={["Tall dorsal fin"]} onConfirm={() => {}} /></div>,
  "season-closure-notice-row": () => <div className="flex w-full max-w-md flex-col gap-2"><SeasonClosureNoticeRow subject="River Alder, trout" status="open" dates="Open 1 Apr to 30 Sep" /><SeasonClosureNoticeRow subject="Lake Reed, pike" status="closing-soon" daysUntil={9} dates="Closed 1 Mar to 31 May" /><SeasonClosureNoticeRow subject="Weir pool, salmon" status="closed" dates="Closed until 1 Jun" /></div>,
};
