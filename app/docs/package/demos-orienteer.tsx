"use client";

import * as React from "react";
import {
  OrienteerPunchesRow, OrienteerSplitsRow, OrienteerStartsRow, OrienteerBibsRow, OrienteerMapsRow, OrienteerBoardRow, OrienteerOutRow, OrienteerCardsRow, OrienteerCoursesRow, OrienteerEntriesRow, OrienteerCluesRow, OrienteerClimbRow,
} from "@goatui/react";

export const ORIENTEER_DEMOS: Record<string, () => React.ReactElement> = {
  "orienteer-punches-row": () => <OrienteerPunchesRow controls={[{ id: "a", code: "31", punched: true }, { id: "b", code: "45", punched: false }, { id: "c", code: "52", punched: true }, { id: "d", code: "60", punched: true }]} />,
  "orienteer-splits-row": () => <OrienteerSplitsRow splits={[{ id: "a", label: "Leg 1", seconds: 310 }, { id: "b", label: "Leg 2", seconds: 190 }, { id: "c", label: "Leg 3", seconds: 420 }, { id: "d", label: "Leg 4", seconds: 380 }]} />,
  "orienteer-starts-row": () => <OrienteerStartsRow starts={[{ id: "a", label: "Ava", slot: "10:00", called: true }, { id: "b", label: "Ben", slot: "10:02", called: true }, { id: "c", label: "Cy", slot: "10:04", called: false }, { id: "d", label: "Di", slot: "10:06", called: false }]} />,
  "orienteer-bibs-row": () => <OrienteerBibsRow first={101} last={120} issued={[101, 102, 103, 105, 106, 108, 110, 111, 112, 115]} />,
  "orienteer-maps-row": () => <OrienteerMapsRow maps={[{ id: "a", label: "Red", count: 40 }, { id: "b", label: "Blue", count: 25 }, { id: "c", label: "Green", count: 12 }]} />,
  "orienteer-board-row": () => <OrienteerBoardRow places={[{ id: "a", label: "Ava", seconds: 1300 }, { id: "b", label: "Ben", seconds: 1385 }, { id: "c", label: "Cy", seconds: 1445 }]} />,
  "orienteer-out-row": () => <OrienteerOutRow runners={[{ id: "a", label: "Ben", outMin: 95 }, { id: "b", label: "Di", outMin: 40 }]} />,
  "orienteer-cards-row": () => <OrienteerCardsRow lent={["4101", "4102", "4103", "4104", "4105"]} returned={["4101", "4103", "4104"]} />,
  "orienteer-courses-row": () => <OrienteerCoursesRow courses={[{ id: "a", label: "Red", km: 4.2, controls: 12 }, { id: "b", label: "Blue", km: 2.8, controls: 8 }]} />,
  "orienteer-entries-row": () => <OrienteerEntriesRow pre={48} onDay={12} />,
  "orienteer-clues-row": () => <OrienteerCluesRow clues={[{ id: "a", code: "31", feature: "Boulder" }, { id: "b", code: "45", feature: "Gully" }, { id: "c", code: "52", feature: "Pond" }]} />,
  "orienteer-climb-row": () => <OrienteerClimbRow climbs={[{ id: "a", label: "Red", metres: 120 }, { id: "b", label: "Blue", metres: 60 }]} />,
};
