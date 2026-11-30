"use client";

import * as React from "react";
import {
  BaristaNoteChip, DrinkBuildRow, FavoriteOrderRow, LoyaltyStarsTile, PastryAddOnRow, PickupReadyTile, QueueSpotTile, RefillDiscountChip,
  RewardRedeemRow, SeasonalDrinkCard, StoreBusyChip, TabShareRow,
} from "@goatui/react";

export const CAFE_DEMOS: Record<string, () => React.ReactElement> = {
  "drink-build-row": () => <DrinkBuildRow drink="Flat white" defaultValue={{ size: "medium", milk: "Oat", shots: 2 }} />,
  "pickup-ready-tile": () => <div className="flex flex-wrap gap-3"><PickupReadyTile orderNo="47" items="Flat white, almond croissant" status="ready" spot="Counter 2" onArrive={() => {}} /><PickupReadyTile orderNo="48" items="Iced oat latte" status="preparing" /><PickupReadyTile orderNo="45" items="Filter coffee" status="collected" /></div>,
  "loyalty-stars-tile": () => <div className="flex flex-wrap gap-3"><LoyaltyStarsTile stars={7} goal={10} reward="a free drink" /><LoyaltyStarsTile stars={10} goal={10} reward="a free drink" /></div>,
  "reward-redeem-row": () => <div className="flex w-full max-w-md flex-col gap-2"><RewardRedeemRow reward="Free pastry" cost={8} balance={5} /><RewardRedeemRow reward="Free drink" cost={10} balance={12} onRedeem={() => {}} /><RewardRedeemRow reward="Bag of beans" cost={20} balance={30} redeemed /></div>,
  "barista-note-chip": () => { const [n, setN] = React.useState(["a", "b", "c"]); return <div className="flex flex-wrap gap-2">{n.includes("a") && <BaristaNoteChip kind="allergy" note="no nuts in the syrup" onRemove={() => setN(n.filter((x) => x !== "a"))} />}{n.includes("b") && <BaristaNoteChip kind="temperature" note="extra hot" onRemove={() => setN(n.filter((x) => x !== "b"))} />}{n.includes("c") && <BaristaNoteChip kind="extra" note="oat milk on the side" />}</div>; },
  "seasonal-drink-card": () => <div className="flex flex-wrap gap-3"><SeasonalDrinkCard name="Maple oat latte" description="Maple syrup and toasted oat over a double shot." price={5.5} serve="both" until="until 31 Dec" onAdd={() => {}} /><SeasonalDrinkCard name="Spiced cold brew" description="Cinnamon and clove, slow steeped." price={4.9} serve="iced" until="until 31 Dec" onAdd={() => {}} /></div>,
  "queue-spot-tile": () => <div className="flex flex-wrap gap-3"><QueueSpotTile ahead={3} /><QueueSpotTile ahead={0} /><QueueSpotTile ahead={12} minutesEach={1} /></div>,
  "tab-share-row": () => { const [p, setP] = React.useState([true, false, false]); const who = ["Maya", "Tom", "Priya"]; const amt = [8.5, 9.25, 7.25]; return <div className="flex w-full max-w-md flex-col gap-2">{who.map((w, i) => <TabShareRow key={w} person={w} amount={amt[i]} total={25} paid={p[i]} onPaidChange={(v) => setP(p.map((x, j) => (j === i ? v : x)))} />)}</div>; },
  "refill-discount-chip": () => <div className="flex flex-wrap gap-2"><RefillDiscountChip amount="$1.00 off" state="available" /><RefillDiscountChip amount="$1.00 off" state="used" /><RefillDiscountChip amount="$1.00 off" state="not-eligible" /></div>,
  "pastry-add-on-row": () => <div className="flex w-full max-w-md flex-col gap-2"><PastryAddOnRow pastry="Almond croissant" price={3.2} pairing="Goes with a flat white" allergens="Contains nuts" /><PastryAddOnRow pastry="Banana bread" price={2.8} pairing="Goes with filter coffee" defaultAdded /><PastryAddOnRow pastry="Cheese scone" price={3} /></div>,
  "favorite-order-row": () => <div className="flex w-full max-w-md flex-col gap-2"><FavoriteOrderRow name="The usual" summary="Large oat flat white, 2 shots, almond croissant" price={8.6} last="Last ordered Tue" onReorder={() => {}} /><FavoriteOrderRow name="Weekend treat" summary="Medium iced vanilla latte" price={4.9} last="Last ordered 2 weeks ago" onReorder={() => {}} /></div>,
  "store-busy-chip": () => <div className="flex flex-wrap gap-2"><StoreBusyChip open time="7 pm" level="quiet" /><StoreBusyChip open time="7 pm" level="moderate" /><StoreBusyChip open time="7 pm" level="busy" /><StoreBusyChip open={false} time="7 am" /></div>,
};
