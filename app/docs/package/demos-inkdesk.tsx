"use client";

import * as React from "react";
import {
  InkdeskSizeRow, InkdeskHoursRow, InkdeskTipRow, InkdeskRangeRow, InkdeskRefRow, InkdeskNextRow, InkdeskSheetRow, InkdeskAreaRow, InkdeskSeriesRow, InkdeskRemindRow, InkdeskStyleRow, InkdeskDayRow,
} from "@goatui/react";

export const INKDESK_DEMOS: Record<string, () => React.ReactElement> = {
  "inkdesk-size-row": () => <InkdeskSizeRow widthCm={12} heightCm={8} bands={[{ id: "a", name: "Small", maxCm: 8 }, { id: "b", name: "Medium", maxCm: 15 }, { id: "c", name: "Large", maxCm: 30 }]} />,
  "inkdesk-hours-row": () => <InkdeskHoursRow estimateH={4} blockH={3} />,
  "inkdesk-tip-row": () => <InkdeskTipRow total={60} defaultSelected="15" />,
  "inkdesk-range-row": () => <InkdeskRangeRow minH={3} maxH={4} rate={120} />,
  "inkdesk-ref-row": () => <InkdeskRefRow count={3} slots={5} />,
  "inkdesk-next-row": () => <InkdeskNextRow artists={[{ id: "a", name: "Ana Reyes", nextFree: "12 Dec", days: 9 }, { id: "b", name: "Sam Brook" }, { id: "c", name: "Priya Nair", nextFree: "4 Dec", days: 1 }]} />,
  "inkdesk-sheet-row": () => <InkdeskSheetRow designs={[{ id: "a", name: "Swallow", taken: false }, { id: "b", name: "Anchor", taken: true }, { id: "c", name: "Moth", taken: false }, { id: "d", name: "Key", taken: false }]} />,
  "inkdesk-area-row": () => <InkdeskAreaRow defaultSelected="b" areas={[{ id: "a", name: "Wrist", maxCm: 6 }, { id: "b", name: "Forearm", maxCm: 20 }, { id: "c", name: "Shoulder", maxCm: 25 }]} />,
  "inkdesk-series-row": () => <InkdeskSeriesRow done={2} sessions={[{ id: "a", date: "4 Nov" }, { id: "b", date: "25 Nov" }, { id: "c", date: "18 Dec" }, { id: "d", date: "8 Jan" }]} />,
  "inkdesk-remind-row": () => <InkdeskRemindRow items={[{ id: "a", name: "Ines Moreau", when: "2 Dec, 10:00", state: "sent" }, { id: "b", name: "Tara Okafor", when: "2 Dec, 10:00", state: "failed" }, { id: "c", name: "Lena Voss", when: "3 Dec, 10:00", state: "due" }, { id: "d", name: "Mia Chen", when: "2 Dec, 10:00", state: "sent" }]} />,
  "inkdesk-style-row": () => <InkdeskStyleRow want="Fine line" artists={[{ id: "a", name: "Ana Reyes", styles: ["Fine line", "Script"] }, { id: "b", name: "Sam Brook", styles: ["Traditional"] }, { id: "c", name: "Priya Nair", styles: ["Fine line", "Botanical"] }]} />,
  "inkdesk-day-row": () => <InkdeskDayRow toCome={2} done={3} noShow={1} cancelled={1} />,
};
