"use client";

import * as React from "react";
import {
  BasketTotalRow, BulkDiscountRow, FarmerStoryCard, FreshnessGuaranteeRow, HarvestDateChip, MarketDayTile, OrganicLabelChip, PreorderPickupRow,
  ProduceSeasonTile, RecipePairingTile, StallLocationRow, WeightPickerRow,
} from "@goatui/react";

export const MARKET_DEMOS: Record<string, () => React.ReactElement> = {
  "produce-season-tile": () => <div className="flex flex-wrap gap-3"><ProduceSeasonTile produce="Sweet corn" from={6} to={8} month={7} /><ProduceSeasonTile produce="Apples" from={8} to={1} month={4} /></div>,
  "weight-picker-row": () => <div className="flex w-full max-w-md flex-col gap-2"><WeightPickerRow produce="Heirloom tomatoes" perKg={6.4} defaultValue={1.5} /><WeightPickerRow produce="Baby carrots" perKg={4.2} defaultValue={0.25} /></div>,
  "stall-location-row": () => <div className="flex w-full max-w-md flex-col gap-2"><StallLocationRow stall="Ashby Hill Farm" row="C" number={4} landmark="Next to the fountain" open /><StallLocationRow stall="Marlow Honey" row="A" number={2} landmark="By the north gate" open={false} /></div>,
  "harvest-date-chip": () => <div className="flex flex-wrap gap-2"><HarvestDateChip daysAgo={0} /><HarvestDateChip daysAgo={1} /><HarvestDateChip daysAgo={2} /><HarvestDateChip daysAgo={4} /></div>,
  "organic-label-chip": () => <div className="flex flex-wrap gap-2"><OrganicLabelChip status="certified" /><OrganicLabelChip status="transitioning" /><OrganicLabelChip status="conventional" /></div>,
  "basket-total-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BasketTotalRow items={6} subtotal={31.4} discount={3.14} minimum={20} /><BasketTotalRow items={2} subtotal={11.5} minimum={20} /></div>,
  "preorder-pickup-row": () => <PreorderPickupRow defaultValue="sat" options={[{ id: "fri", day: "Friday 15 Mar", window: "3:00 to 6:00 pm", cutoff: "Order by Thu 6 pm", full: true }, { id: "sat", day: "Saturday 16 Mar", window: "8:00 am to 1:00 pm", cutoff: "Order by Fri 6 pm" }, { id: "sun", day: "Sunday 17 Mar", window: "9:00 am to 12:00 pm", cutoff: "Order by Sat 6 pm" }]} />,
  "farmer-story-card": () => <FarmerStoryCard farm="Ashby Hill Farm" farmer="Rosa Ketteridge" years={14} distance="12 km from the market" story="We started with half an acre and a borrowed tractor. Today the whole hillside is tomatoes, beans and squash, and every crate on this stall was picked within a day of the market." practices={["No spray", "Rain fed", "Family run"]} />,
  "recipe-pairing-tile": () => <RecipePairingTile produce="Heirloom tomatoes" recipe="Tomato and white bean salad" minutes={15} extras={["White beans", "Basil", "Red onion"]} onAdd={() => {}} />,
  "bulk-discount-row": () => <div className="flex w-full max-w-md flex-col gap-2"><BulkDiscountRow item="Sweet corn, per ear" unitPrice={1.2} quantity={6} tiers={[{ min: 6, percent: 5 }, { min: 12, percent: 10 }, { min: 24, percent: 15 }]} /><BulkDiscountRow item="Apples, per kg" unitPrice={3.5} quantity={30} tiers={[{ min: 5, percent: 5 }, { min: 10, percent: 10 }, { min: 20, percent: 15 }]} /></div>,
  "freshness-guarantee-row": () => { const [c, setC] = React.useState(false); return <div className="flex w-full max-w-md flex-col gap-2"><FreshnessGuaranteeRow hours={24} claimed={c} onClaim={() => setC(true)} /><FreshnessGuaranteeRow hours={24} claimed /></div>; },
  "market-day-tile": () => <MarketDayTile market="Riverside Saturday Market" today="Sat" schedule={[{ day: "Wed", hours: "4:00 to 7:00 pm" }, { day: "Thu" }, { day: "Fri" }, { day: "Sat", hours: "8:00 am to 1:00 pm" }, { day: "Sun", hours: "9:00 am to 12:00 pm" }]} />,
};
