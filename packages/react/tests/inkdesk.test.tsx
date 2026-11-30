import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InkdeskSizeRow } from "../src/components/inkdesk-size-row";
import { InkdeskHoursRow } from "../src/components/inkdesk-hours-row";
import { InkdeskTipRow } from "../src/components/inkdesk-tip-row";
import { InkdeskRangeRow } from "../src/components/inkdesk-range-row";
import { InkdeskRefRow } from "../src/components/inkdesk-ref-row";
import { InkdeskNextRow } from "../src/components/inkdesk-next-row";
import { InkdeskSheetRow } from "../src/components/inkdesk-sheet-row";
import { InkdeskAreaRow } from "../src/components/inkdesk-area-row";
import { InkdeskSeriesRow } from "../src/components/inkdesk-series-row";
import { InkdeskRemindRow } from "../src/components/inkdesk-remind-row";
import { InkdeskStyleRow } from "../src/components/inkdesk-style-row";
import { InkdeskDayRow } from "../src/components/inkdesk-day-row";

const st = () => screen.getByRole("status").textContent;

describe("Inkdesk family", () => {
  it("InkdeskSizeRow shows its status", () => {
    render(<InkdeskSizeRow widthCm={12} heightCm={8} bands={[{ id: "a", name: "Small", maxCm: 8 }, { id: "b", name: "Medium", maxCm: 15 }, { id: "c", name: "Large", maxCm: 30 }]} />);
    expect(st()).toBe("12 x 8 cm, Medium band");
  });
  it("InkdeskHoursRow shows its status", () => {
    render(<InkdeskHoursRow estimateH={4} blockH={3} />);
    expect(st()).toBe("Estimate 4 h, block 3 h, 1 h over");
  });
  it("InkdeskTipRow shows its status", () => {
    render(<InkdeskTipRow total={60} defaultSelected="15" />);
    expect(st()).toBe("Tip 15%, $9.00, $69.00 in all");
  });
  it("InkdeskRangeRow shows its status", () => {
    render(<InkdeskRangeRow minH={3} maxH={4} rate={120} />);
    expect(st()).toBe("3 to 4 h at $120.00 an h, $360.00 to $480.00");
  });
  it("InkdeskRefRow shows its status", () => {
    render(<InkdeskRefRow count={3} slots={5} />);
    expect(st()).toBe("3 of 5 reference images");
  });
  it("InkdeskNextRow shows its status", () => {
    render(<InkdeskNextRow artists={[{ id: "a", name: "Ana Reyes", nextFree: "12 Dec", days: 9 }, { id: "b", name: "Sam Brook" }, { id: "c", name: "Priya Nair", nextFree: "4 Dec", days: 1 }]} />);
    expect(st()).toBe("Soonest: Priya Nair, in 1 day");
  });
  it("InkdeskSheetRow shows its status", () => {
    render(<InkdeskSheetRow designs={[{ id: "a", name: "Swallow", taken: false }, { id: "b", name: "Anchor", taken: true }, { id: "c", name: "Moth", taken: false }, { id: "d", name: "Key", taken: false }]} />);
    expect(st()).toBe("3 of 4 designs free");
  });
  it("InkdeskAreaRow shows its status", () => {
    render(<InkdeskAreaRow defaultSelected="b" areas={[{ id: "a", name: "Wrist", maxCm: 6 }, { id: "b", name: "Forearm", maxCm: 20 }, { id: "c", name: "Shoulder", maxCm: 25 }]} />);
    expect(st()).toBe("Forearm, up to 20 cm");
  });
  it("InkdeskSeriesRow shows its status", () => {
    render(<InkdeskSeriesRow done={2} sessions={[{ id: "a", date: "4 Nov" }, { id: "b", date: "25 Nov" }, { id: "c", date: "18 Dec" }, { id: "d", date: "8 Jan" }]} />);
    expect(st()).toBe("Session 2 of 4 done, next 18 Dec");
  });
  it("InkdeskRemindRow shows its status", () => {
    render(<InkdeskRemindRow items={[{ id: "a", name: "Ines Moreau", when: "2 Dec, 10:00", state: "sent" }, { id: "b", name: "Tara Okafor", when: "2 Dec, 10:00", state: "failed" }, { id: "c", name: "Lena Voss", when: "3 Dec, 10:00", state: "due" }, { id: "d", name: "Mia Chen", when: "2 Dec, 10:00", state: "sent" }]} />);
    expect(st()).toBe("2 of 4 sent, 1 not delivered");
  });
  it("InkdeskStyleRow shows its status", () => {
    render(<InkdeskStyleRow want="Fine line" artists={[{ id: "a", name: "Ana Reyes", styles: ["Fine line", "Script"] }, { id: "b", name: "Sam Brook", styles: ["Traditional"] }, { id: "c", name: "Priya Nair", styles: ["Fine line", "Botanical"] }]} />);
    expect(st()).toBe("2 of 3 artists do Fine line");
  });
  it("InkdeskDayRow shows its status", () => {
    render(<InkdeskDayRow toCome={2} done={3} noShow={1} cancelled={1} />);
    expect(st()).toBe("7 bookings, 3 done, 2 to come, 1 no show, 1 cancelled");
  });
  it("InkdeskTipRow handles No tip and no choice", () => {
    render(<InkdeskTipRow total={60} />);
    expect(st()).toBe("Pick a tip");
    fireEvent.click(screen.getByRole("radio", { name: /No tip/ }));
    expect(st()).toBe("No tip, $60.00");
  });
  it("InkdeskSizeRow says when the design is over the largest band", () => {
    render(<InkdeskSizeRow widthCm={40} heightCm={10} bands={[{ id: "a", name: "Small", maxCm: 8 }]} />);
    expect(st()).toBe("40 x 10 cm, over the largest band");
  });
  it("InkdeskHoursRow says spare hours", () => {
    render(<InkdeskHoursRow estimateH={2} blockH={3} />);
    expect(st()).toBe("Estimate 2 h, block 3 h, 1 h spare");
  });
  it("InkdeskNextRow says everyone is booked out", () => {
    render(<InkdeskNextRow artists={[{ id: "a", name: "Sam Brook" }]} />);
    expect(st()).toBe("Everyone booked out");
  });
  it("InkdeskSeriesRow says all sessions done", () => {
    render(<InkdeskSeriesRow done={2} sessions={[{ id: "a", date: "1 Dec" }, { id: "b", date: "8 Dec" }]} />);
    expect(st()).toBe("All 2 sessions done");
  });
  it("InkdeskAreaRow asks for a pick", () => {
    render(<InkdeskAreaRow areas={[{ id: "a", name: "Wrist", maxCm: 6 }]} />);
    expect(st()).toBe("Pick an area");
  });
  it("InkdeskDayRow says 1 booking", () => {
    render(<InkdeskDayRow toCome={1} done={0} noShow={0} cancelled={0} />);
    expect(st()).toBe("1 booking, 0 done, 1 to come, 0 no show, 0 cancelled");
  });
});
