"use client";

import * as React from "react";
import {
  AllergenLabelChip, BakeCountdownRow, BakerSpecialCard, BoxBuilderRow, BreadBoxSubscriptionRow, CakeBuildRow, CakeMessageRow, FlavorSamplerTile,
  FreshBatchTile, LoafSliceRow, PickupSlotRow, SoldOutWaitlistRow,
} from "@goatui/react";

export const BAKERY_DEMOS: Record<string, () => React.ReactElement> = {
  "cake-build-row": () => <CakeBuildRow cake="Celebration cake" perServing={4} defaultValue={{ tiers: 2, flavor: "Dark chocolate", servings: 20 }} />,
  "fresh-batch-tile": () => <div className="flex flex-wrap gap-3"><FreshBatchTile item="Country sourdough" bakedAt="6:30 am" left={10} total={12} /><FreshBatchTile item="Butter croissant" bakedAt="7:00 am" left={2} total={12} /><FreshBatchTile item="Rye loaf" bakedAt="6:30 am" left={0} total={8} /></div>,
  "allergen-label-chip": () => <div className="flex flex-wrap gap-2"><AllergenLabelChip allergen="gluten" level="contains" /><AllergenLabelChip allergen="dairy" level="contains" /><AllergenLabelChip allergen="nuts" level="may-contain" /><AllergenLabelChip allergen="sesame" level="may-contain" /><AllergenLabelChip allergen="egg" level="free" /></div>,
  "bake-countdown-row": () => { const [r, setR] = React.useState(605); React.useEffect(() => { const id = setInterval(() => setR((v) => Math.max(0, v - 1)), 1000); return () => clearInterval(id); }, []); return <div className="flex w-full max-w-md flex-col gap-2"><BakeCountdownRow item="Baguettes" remaining={r} total={1200} /><BakeCountdownRow item="Focaccia" remaining={40} total={1500} /><BakeCountdownRow item="Rye loaf" remaining={0} total={1800} /></div>; },
  "loaf-slice-row": () => <LoafSliceRow loaf="Seeded rye" defaultValue="sliced" />,
  "cake-message-row": () => <CakeMessageRow defaultValue="Happy 30th Sam" />,
  "pickup-slot-row": () => { const [c, setC] = React.useState(1); const s = [["8:00 to 8:30", 9], ["8:30 to 9:00", 2], ["9:00 to 9:30", 0], ["9:30 to 10:00", 6]] as const; return <div role="radiogroup" aria-label="Pickup time" className="flex w-full max-w-md flex-col gap-2">{s.map(([w, l], i) => <PickupSlotRow key={w} window={w} left={l} chosen={c === i} onClick={() => setC(i)} />)}</div>; },
  "box-builder-row": () => <BoxBuilderRow size={12} items={["Plain croissant", "Pain au chocolat", "Cinnamon knot", "Almond twist"]} defaultValue={[{ name: "Plain croissant", count: 4 }, { name: "Cinnamon knot", count: 3 }]} />,
  "sold-out-waitlist-row": () => { const [p, setP] = React.useState<number | undefined>(undefined); return <div className="flex w-full max-w-md flex-col gap-2"><SoldOutWaitlistRow item="Cinnamon knot" back="Back Saturday" position={p} onJoin={() => setP(3)} onLeave={() => setP(undefined)} /><SoldOutWaitlistRow item="Cardamom bun" back="Back Sunday" position={1} onLeave={() => {}} /></div>; },
  "baker-special-card": () => <div className="flex flex-wrap gap-3"><BakerSpecialCard name="Fig and walnut loaf" note="The first figs came in this morning, so I made this one for you." baker="Ines" price={7.5} days="Saturday only" left={6} onOrder={() => {}} /><BakerSpecialCard name="Pear frangipane tart" note="Last of the pears." baker="Ines" price={18} days="Friday only" left={0} onOrder={() => {}} /></div>,
  "bread-box-subscription-row": () => { const [p, setP] = React.useState(false); return <div className="flex w-full max-w-md flex-col gap-2"><BreadBoxSubscriptionRow plan="Weekly sourdough box" contents="1 sourdough, 1 rye, 4 rolls" next="Sat 16 Mar" price={14} paused={p} onPausedChange={setP} /><BreadBoxSubscriptionRow plan="Fortnightly pastry box" contents="6 mixed pastries" next="Sat 23 Mar" price={19} paused /></div>; },
  "flavor-sampler-tile": () => <FlavorSamplerTile flavors={["Lemon", "Pistachio", "Raspberry", "Salted caramel", "Dark chocolate", "Hazelnut"]} pick={4} defaultValue={["Lemon", "Pistachio", "Raspberry"]} />,
};
