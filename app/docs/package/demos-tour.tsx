"use client";

import * as React from "react";
import {
  TourRouteRow, TourElevationRow, TourBikeRow, TourLuggageRow, TourStopRow, TourVanRow, TourPaceRow, TourKitRow, TourWeatherRow, TourMealStopRow, TourPriceRow, TourTrackerRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const TOUR_DEMOS: Record<string, () => React.ReactElement> = {
  "tour-route-row": () => <TourRouteRow days={[{ id: "1", day: "Day 1", from: "Lakeside", to: "Hillford", distance: 54 }, { id: "2", day: "Day 2", from: "Hillford", to: "Old Mill", distance: 71 }, { id: "3", day: "Day 3", from: "Old Mill", to: "Harbour Town", distance: 48 }]} />,
  "tour-elevation-row": () => <div className={W}><TourElevationRow climb={420} descent={400} grade="easy" /><TourElevationRow climb={1450} descent={1380} grade="moderate" note="Two long climbs on day 2" /><TourElevationRow climb={2600} descent={2550} grade="hard" /></div>,
  "tour-bike-row": () => <TourBikeRow defaultKind="road" defaultSize="m" kinds={[{ id: "road", name: "Road bike", fee: 0 }, { id: "hyb", name: "Hybrid bike", fee: 0 }, { id: "ebike", name: "Electric bike", fee: 60 }]} sizes={[{ id: "s", label: "S", fits: "155 to 168 cm" }, { id: "m", label: "M", fits: "168 to 180 cm" }, { id: "l", label: "L", fits: "180 to 192 cm" }]} />,
  "tour-luggage-row": () => <div className={W}><TourLuggageRow feePerBag={25} limit="Up to 18 kg a bag" defaultBags={2} /><TourLuggageRow feePerBag={0} /></div>,
  "tour-stop-row": () => <TourStopRow stops={[{ id: "a", place: "Hillford", name: "Mill House Inn", nights: 2, note: "Breakfast included" }, { id: "b", place: "Old Mill", name: "Riverside Hostel", nights: 1 }, { id: "c", place: "Harbour Town", name: "Quay Hotel", nights: 2, note: "Bike store on site" }]} />,
  "tour-van-row": () => <div className={W}><TourVanRow day="Day 3" seatsLeft={3} meets="Old Mill car park, 13:00" defaultRide /><TourVanRow day="Day 4" seatsLeft={1} /><TourVanRow day="Day 5" seatsLeft={0} /></div>,
  "tour-pace-row": () => <TourPaceRow defaultSelected="stead" groups={[{ id: "lei", name: "Leisurely", pace: "About 14 km/h", riders: 6, capacity: 10 }, { id: "stead", name: "Steady", pace: "About 18 km/h", riders: 9, capacity: 10 }, { id: "fast", name: "Brisk", pace: "About 22 km/h", riders: 8, capacity: 8 }]} />,
  "tour-kit-row": () => <TourKitRow pieces={[{ id: "helmet", name: "Helmet", size: "M", fee: 6, hired: true }, { id: "pan", name: "Pannier set", fee: 0 }, { id: "lock", name: "Lock and lights", fee: 3 }]} />,
  "tour-weather-row": () => <div className={W}><TourWeatherRow day="Day 2" forecast="Dry, light wind" status="none" /><TourWeatherRow day="Day 3" forecast="Rain from midday" status="proposed" change="Ride via the valley road, 12 km shorter" /><TourWeatherRow day="Day 4" forecast="Strong wind on the coast" status="confirmed" change="Start at 08:00 from the inn" /></div>,
  "tour-meal-stop-row": () => <TourMealStopRow stops={[{ id: "a", time: "10:30", place: "Hillford bakery", kind: "snack" }, { id: "b", time: "12:45", place: "Lakeside cafe", kind: "lunch", included: true }, { id: "c", time: "15:00", place: "Viewpoint bench", kind: "rest" }, { id: "d", time: "18:30", place: "Old Mill pub", kind: "lunch" }]} />,
  "tour-price-row": () => <TourPriceRow price={590} deposit={100} defaultRiders={2} />,
  "tour-tracker-row": () => <TourTrackerRow defaultSelected="gpx" formats={[{ id: "gpx", name: "GPX", note: "Works with most bike computers" }, { id: "fit", name: "FIT", note: "For compatible watches" }]} />,
};
