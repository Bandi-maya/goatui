import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrienteerPunchesRow } from "../src/components/orienteer-punches-row";
import { OrienteerSplitsRow } from "../src/components/orienteer-splits-row";
import { OrienteerStartsRow } from "../src/components/orienteer-starts-row";
import { OrienteerBibsRow } from "../src/components/orienteer-bibs-row";
import { OrienteerMapsRow } from "../src/components/orienteer-maps-row";
import { OrienteerBoardRow } from "../src/components/orienteer-board-row";
import { OrienteerOutRow } from "../src/components/orienteer-out-row";
import { OrienteerCardsRow } from "../src/components/orienteer-cards-row";
import { OrienteerCoursesRow } from "../src/components/orienteer-courses-row";
import { OrienteerEntriesRow } from "../src/components/orienteer-entries-row";
import { OrienteerCluesRow } from "../src/components/orienteer-clues-row";
import { OrienteerClimbRow } from "../src/components/orienteer-climb-row";

const st = () => screen.getByRole("status").textContent;

describe("Orienteer family", () => {
  it("punches", () => { render(<OrienteerPunchesRow controls={[{ id: "a", code: "31", punched: true }, { id: "b", code: "45", punched: false }]} />); expect(st()).toBe("Punches 1 of 2 controls, missed 45"); });
  it("punches all", () => { render(<OrienteerPunchesRow controls={[{ id: "a", code: "31", punched: true }]} />); expect(st()).toBe("Punches all 1 controls"); });
  it("splits", () => { render(<OrienteerSplitsRow splits={[{ id: "a", label: "Leg 1", seconds: 310 }, { id: "b", label: "Leg 2", seconds: 190 }]} />); expect(st()).toBe("Splits 2 legs, total 8:20, fastest Leg 2 at 3:10"); });
  it("splits none", () => { render(<OrienteerSplitsRow splits={[]} />); expect(st()).toBe("Splits none"); });
  it("starts", () => { render(<OrienteerStartsRow starts={[{ id: "a", label: "Ava", slot: "10:00", called: true }, { id: "b", label: "Ben", slot: "10:02", called: false }]} />); expect(st()).toBe("Starts 1 of 2 called, next Ben at 10:02"); });
  it("starts all", () => { render(<OrienteerStartsRow starts={[{ id: "a", label: "Ava", slot: "10:00", called: true }]} />); expect(st()).toBe("Starts all 1 called"); });
  it("bibs", () => { render(<OrienteerBibsRow first={101} last={110} issued={[101, 102, 105]} />); expect(st()).toBe("Bibs 3 of 10 issued, 7 spare"); });
  it("maps", () => { render(<OrienteerMapsRow maps={[{ id: "a", label: "Red", count: 40 }, { id: "b", label: "Blue", count: 25 }]} />); expect(st()).toBe("Maps Red 40, Blue 25, 65 in all"); });
  it("board", () => { render(<OrienteerBoardRow places={[{ id: "a", label: "Ava", seconds: 1300 }, { id: "b", label: "Ben", seconds: 1385 }]} />); expect(st()).toBe("Board 2 places, first Ava 21:40, last Ben 23:05, gap 1:25"); });
  it("board none", () => { render(<OrienteerBoardRow places={[]} />); expect(st()).toBe("Board no places"); });
  it("out", () => { render(<OrienteerOutRow runners={[{ id: "a", label: "Ben", outMin: 95 }, { id: "b", label: "Di", outMin: 40 }]} />); expect(st()).toBe("Out 2 runners, longest Ben 95 min"); });
  it("out none", () => { render(<OrienteerOutRow runners={[]} />); expect(st()).toBe("Out none"); });
  it("cards", () => { render(<OrienteerCardsRow lent={["4101", "4102"]} returned={["4101"]} />); expect(st()).toBe("Cards 1 of 2 returned, 1 out"); });
  it("cards all", () => { render(<OrienteerCardsRow lent={["4101"]} returned={["4101"]} />); expect(st()).toBe("All 1 cards returned"); });
  it("courses", () => { render(<OrienteerCoursesRow courses={[{ id: "a", label: "Red", km: 4.2, controls: 12 }]} />); expect(st()).toBe("Courses Red 4.2 km 12 controls"); });
  it("entries", () => { render(<OrienteerEntriesRow pre={48} onDay={12} />); expect(st()).toBe("Entries 48 pre-entered, 12 on the day, 60 in all"); });
  it("clues", () => { render(<OrienteerCluesRow clues={[{ id: "a", code: "31", feature: "Boulder" }, { id: "b", code: "45", feature: "Gully" }]} />); expect(st()).toBe("Clues 2 controls, first 31 Boulder"); });
  it("climb", () => { render(<OrienteerClimbRow climbs={[{ id: "a", label: "Red", metres: 120 }, { id: "b", label: "Blue", metres: 60 }]} />); expect(st()).toBe("Climb Red 120 m, Blue 60 m, most Red"); });
  it("merges className last and forwards ref", () => { const r = React.createRef<HTMLDivElement>(); const { container } = render(<OrienteerEntriesRow ref={r} pre={1} onDay={1} className="mt-9" />); expect(r.current).toBe(container.firstChild); expect((container.firstChild as HTMLElement).className.split(" ").pop()).toBe("mt-9"); });
});
