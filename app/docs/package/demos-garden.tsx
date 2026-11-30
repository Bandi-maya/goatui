"use client";

import * as React from "react";
import {
  BedLayoutTile, FeedLogRow, HarvestTrackerRow, HeightLogStrip, PestAlertBanner, PlantCareRow, PlantDiagnosisCard, PlantIdResultCard, SoilMoistureRow, SowingMonthStrip,
  SunExposureMeter, ThirstCountdownTile,
} from "@goatui/react";

const Care = () => { const [t, setT] = React.useState([{ id: "w", label: "Water", dueIn: -1 }, { id: "m", label: "Mist leaves", dueIn: 2 }, { id: "f", label: "Feed", dueIn: 9 }]); return <PlantCareRow plant="Monstera" place="Living room" tasks={t} onDone={(id) => setT(t.filter((x) => x.id !== id))} />; };

export const GARDEN_DEMOS: Record<string, () => React.ReactElement> = {
  "plant-care-row": () => <Care />,
  "thirst-countdown-tile": () => <div className="flex flex-wrap gap-3"><ThirstCountdownTile plant="Boston fern" daysLeft={3} interval={7} onWater={() => undefined} /><ThirstCountdownTile plant="Basil" daysLeft={0} interval={4} onWater={() => undefined} /></div>,
  "sun-exposure-meter": () => <div className="flex w-full max-w-md flex-col gap-3"><SunExposureMeter level={2} needs={4} label="Balcony" /><SunExposureMeter level={3} needs={3} label="Back bed" /></div>,
  "soil-moisture-row": () => <div className="flex w-full max-w-md flex-col gap-3"><SoilMoistureRow plant="Basil" percent={28} /><SoilMoistureRow plant="Fern" percent={52} /><SoilMoistureRow plant="Mint" percent={88} /></div>,
  "plant-diagnosis-card": () => <PlantDiagnosisCard plant="Pothos" symptom="Yellow lower leaves" causes={[{ id: "a", cause: "Low light", likelihood: 22, fix: "Move it closer to a bright window." }, { id: "b", cause: "Overwatering", likelihood: 68, fix: "Let the top 3 cm of soil dry before watering again." }, { id: "c", cause: "Root crowding", likelihood: 35, fix: "Check the drainage holes and repot if roots circle." }]} />,
  "height-log-strip": () => <HeightLogStrip plant="Tomato, Sungold" entries={[{ label: "Apr", cm: 8 }, { label: "May", cm: 22 }, { label: "Jun", cm: 51 }, { label: "Jul", cm: 94 }, { label: "Aug", cm: 128 }]} />,
  "sowing-month-strip": () => <SowingMonthStrip crop="Garden peas" sow={[2, 3, 4]} plant={[5]} harvest={[6, 7, 8]} now={4} />,
  "feed-log-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><FeedLogRow date="3 Mar" product="Tomato feed" npk="4-3-8" amount="20 ml" nextIn={7} /><FeedLogRow date="18 Feb" product="Seaweed extract" npk="1-0-2" amount="30 ml" nextIn={0} note="Roots looked pale." /></ul>,
  "pest-alert-banner": () => { const [open, setOpen] = React.useState(true); return <div className="flex w-full max-w-md flex-col gap-3">{open && <PestAlertBanner pest="Aphids" severity="act" plants={["Rose", "Basil"]} advice="Spray with soapy water, then check again in 2 days." onTreat={() => undefined} onDismiss={() => setOpen(false)} />}<PestAlertBanner pest="Slug trails" severity="watch" plants={["Lettuce"]} advice="Check after rain." /></div>; },
  "bed-layout-tile": () => <BedLayoutTile name="Bed A" size="1.2 x 2.4 m" sun="Full sun" columns={4} onCellSelect={() => undefined} cells={[{ id: "1", plant: "Kale" }, { id: "2", plant: "Kale" }, { id: "3", plant: "Leek" }, { id: "4" }, { id: "5", plant: "Beet" }, { id: "6" }, { id: "7", plant: "Chard" }, { id: "8" }]} />,
  "harvest-tracker-row": () => <div className="flex w-full max-w-md flex-col gap-3"><HarvestTrackerRow crop="Courgette" picked={3.5} expected={12} ready lastPick="Tuesday" onLog={() => undefined} /><HarvestTrackerRow crop="Carrots" picked={0} expected={6} /></div>,
  "plant-id-result-card": () => <PlantIdResultCard onSave={() => undefined} onReject={() => undefined} matches={[{ id: "a", name: "Monstera", latin: "Monstera deliciosa", confidence: 88 }, { id: "b", name: "Split-leaf philodendron", latin: "Thaumatophyllum bipinnatifidum", confidence: 41 }, { id: "c", name: "Swiss cheese vine", latin: "Monstera adansonii", confidence: 22 }]} />,
};
