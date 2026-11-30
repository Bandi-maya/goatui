"use client";

import * as React from "react";
import {
  BirthdayHostRow, BucketDealRow, BumperRailsRow, GameCardBalanceRow, HandicapNoteRow, HighScoreBoardRow,
  LaneBookingSlotRow, LeagueNightStandingRow, PartyPackageRow, PerGamePriceRow, ShoeHireSizeRow, TokenBundleRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const BOWLING_DEMOS: Record<string, () => React.ReactElement> = {
  "lane-booking-slot-row": () => <div className={W}><LaneBookingSlotRow day="Fri 12 Sep" time="19:00" length="1 hour" lanesLeft={6} defaultSelected /><LaneBookingSlotRow day="Fri 12 Sep" time="20:00" length="1 hour" lanesLeft={1} /><LaneBookingSlotRow day="Fri 12 Sep" time="21:00" length="1 hour" lanesLeft={0} /></div>,
  "shoe-hire-size-row": () => <ShoeHireSizeRow sizes={["5", "6", "7", "8", "9"]} price={4} defaultSelected="7" />,
  "game-card-balance-row": () => <div className={W}><GameCardBalanceRow card="Card ending 4821" credits={240} perPlay={12} onTopUp={() => {}} /><GameCardBalanceRow card="Card ending 1177" credits={14} perPlay={6} onTopUp={() => {}} /><GameCardBalanceRow card="Card ending 0932" credits={0} /></div>,
  "party-package-row": () => <PartyPackageRow defaultSelected="strike" packages={[{ id: "spare", name: "Spare", guests: 8, price: 160, includes: "2 lanes for 1 hour, shoes, pizza" }, { id: "strike", name: "Strike", guests: 12, price: 240, includes: "3 lanes for 2 hours, shoes, pizza, 40 arcade credits each" }]} />,
  "league-night-standing-row": () => <div className={W}><LeagueNightStandingRow team="Pin Pals" position={1} played={12} points={34} average={612} /><LeagueNightStandingRow team="Gutter Gang" position={2} played={12} points={31} average={598} mine /><LeagueNightStandingRow team="Split Decision" position={3} played={11} points={27} /></div>,
  "birthday-host-row": () => <div className={W}><BirthdayHostRow host="Sam" guestOfHonour="Ada" turning={9} guests={12} confirmed onContact={() => {}} /><BirthdayHostRow host="To be assigned" guestOfHonour="Leo" turning={7} guests={8} confirmed={false} /></div>,
  "high-score-board-row": () => <HighScoreBoardRow game="Space Run" you="MAY" entries={[{ name: "ROB", score: 98450 }, { name: "MAY", score: 91200 }, { name: "ADA", score: 77300 }, { name: "LEO", score: 64150 }]} />,
  "per-game-price-row": () => <PerGamePriceRow price={5.5} games={3} people={4} band="Off peak" />,
  "bucket-deal-row": () => <BucketDealRow name="Fries and drinks bucket" price={18} pick={3} choices={["Fries", "Wings", "Cola", "Lemonade", "Nachos"]} defaultSelected={["Fries", "Cola"]} />,
  "bumper-rails-row": () => <div className={W}><BumperRailsRow lane="Lane 7" fee={0} defaultChecked /><BumperRailsRow lane="Lane 8" fee={2} /></div>,
  "token-bundle-row": () => <TokenBundleRow defaultSelected="b" bundles={[{ id: "a", tokens: 20, price: 10 }, { id: "b", tokens: 50, price: 22, bonus: 10 }, { id: "c", tokens: 100, price: 40, bonus: 30 }]} />,
  "handicap-note-row": () => <HandicapNoteRow bowler="Sam R." average={140} base={220} percent={90} />,
};
