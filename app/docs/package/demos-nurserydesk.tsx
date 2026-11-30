"use client";

import * as React from "react";
import {
  NurserydeskRollRow, NurserydeskAdultsRow, NurserydeskStepsRow, NurserydeskRoomsRow, NurserydeskSlipsRow, NurserydeskSiblingsRow, NurserydeskBooksRow, NurserydeskArtRow, NurserydeskShowRow, NurserydeskSongsRow, NurserydeskPegsRow, NurserydeskWeatherRow,
} from "@goatui/react";

export const NURSERYDESK_DEMOS: Record<string, () => React.ReactElement> = {
  "nurserydesk-roll-row": () => <NurserydeskRollRow collected={14} registered={20} />,
  "nurserydesk-adults-row": () => <NurserydeskAdultsRow adults={[{ id: "a", label: "Adult A", checked: true }, { id: "b", label: "Adult B", checked: true }, { id: "c", label: "Adult C", checked: false }]} />,
  "nurserydesk-steps-row": () => <NurserydeskStepsRow steps={[{ id: "a", label: "Name", done: true }, { id: "b", label: "Bag", done: true }, { id: "c", label: "Note", done: false }, { id: "d", label: "Sign", done: false }]} />,
  "nurserydesk-rooms-row": () => <NurserydeskRoomsRow rooms={[{ id: "a", label: "Robins", count: 4 }, { id: "b", label: "Wrens", count: 2 }]} />,
  "nurserydesk-slips-row": () => <NurserydeskSlipsRow handed={6} written={8} />,
  "nurserydesk-siblings-row": () => <NurserydeskSiblingsRow siblings={[{ id: "a", label: "Ava", collected: true }, { id: "b", label: "Ben", collected: true }, { id: "c", label: "Cy", collected: false }]} />,
  "nurserydesk-books-row": () => <NurserydeskBooksRow swapped={6} bags={9} />,
  "nurserydesk-art-row": () => <NurserydeskArtRow pinned={5} frames={8} />,
  "nurserydesk-show-row": () => <NurserydeskShowRow turns={[{ id: "a", label: "Ava" }, { id: "b", label: "Ben" }, { id: "c", label: "Cy" }, { id: "d", label: "Di" }]} current={2} />,
  "nurserydesk-songs-row": () => <NurserydeskSongsRow sung={4} songs={6} />,
  "nurserydesk-pegs-row": () => <NurserydeskPegsRow pegs={[{ id: "a", label: "Ava", hung: true }, { id: "b", label: "Ben", hung: true }, { id: "c", label: "Cy", hung: false }, { id: "d", label: "Di", hung: true }]} />,
  "nurserydesk-weather-row": () => <NurserydeskWeatherRow kinds={["Sun", "Cloud", "Rain", "Wind"]} chosen={2} />,
};
