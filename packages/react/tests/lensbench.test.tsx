import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LensbenchScratchRow } from "../src/components/lensbench-scratch-row";
import { LensbenchHingeRow } from "../src/components/lensbench-hinge-row";
import { LensbenchTiltRow } from "../src/components/lensbench-tilt-row";
import { LensbenchDrawerRow } from "../src/components/lensbench-drawer-row";
import { LensbenchSlotRow } from "../src/components/lensbench-slot-row";
import { LensbenchTagRow } from "../src/components/lensbench-tag-row";
import { LensbenchPolishRow } from "../src/components/lensbench-polish-row";
import { LensbenchBagRow } from "../src/components/lensbench-bag-row";
import { LensbenchCureRow } from "../src/components/lensbench-cure-row";
import { LensbenchQuoteRow } from "../src/components/lensbench-quote-row";
import { LensbenchShapeRow } from "../src/components/lensbench-shape-row";
import { LensbenchMethodRow } from "../src/components/lensbench-method-row";

const st = () => screen.getByRole("status").textContent;

describe("Lensbench family", () => {
  it("LensbenchScratchRow shows its status", () => {
    render(<LensbenchScratchRow right={2} left={0} />);
    expect(st()).toBe("Right lens 2 marks, left lens none");
  });
  it("LensbenchHingeRow shows its status", () => {
    render(<LensbenchHingeRow angle={104} minAngle={85} maxAngle={100} />);
    expect(st()).toBe("Opens to 104 degrees, over the 85 to 100 range");
  });
  it("LensbenchTiltRow shows its status", () => {
    render(<LensbenchTiltRow tiltMm={2} limitMm={1} />);
    expect(st()).toBe("Right side 2 mm higher, over the 1 mm limit");
  });
  it("LensbenchDrawerRow shows its status", () => {
    render(<LensbenchDrawerRow drawers={[{ id: "a", name: "Nose pads", left: 24, lowAt: 10 }, { id: "b", name: "Arm screws", left: 6, lowAt: 10 }, { id: "c", name: "Arm tips", left: 0, lowAt: 4 }, { id: "d", name: "Hinge pins", left: 18, lowAt: 8 }]} />);
    expect(st()).toBe("1 empty, 1 low of 4 drawers");
  });
  it("LensbenchSlotRow shows its status", () => {
    render(<LensbenchSlotRow slotMin={30} jobs={[{ id: "a", name: "Arm screw", minutes: 5 }, { id: "b", name: "Nose pads", minutes: 8 }, { id: "c", name: "Frame glue", minutes: 12 }]} />);
    expect(st()).toBe("3 jobs, 25 min of 30 min, 5 min spare");
  });
  it("LensbenchTagRow shows its status", () => {
    render(<LensbenchTagRow tag="214" bag="241" />);
    expect(st()).toBe("Tag 214 does not match bag 241");
  });
  it("LensbenchPolishRow shows its status", () => {
    render(<LensbenchPolishRow planned={4} defaultDone={2} />);
    expect(st()).toBe("2 of 4 passes done");
  });
  it("LensbenchBagRow shows its status", () => {
    render(<LensbenchBagRow defaultPacked={["a", "c"]} items={[{ id: "a", name: "Case" }, { id: "b", name: "Cloth" }, { id: "c", name: "Spare screws" }]} />);
    expect(st()).toBe("2 of 3 in the bag");
  });
  it("LensbenchCureRow shows its status", () => {
    render(<LensbenchCureRow elapsed={12} cure={30} />);
    expect(st()).toBe("Curing, 12 of 30 min, 18 min left");
  });
  it("LensbenchQuoteRow shows its status", () => {
    render(<LensbenchQuoteRow lines={[{ id: "a", label: "Nose pads", qty: 1, price: 4.5 }, { id: "b", label: "Arm screw", qty: 2, price: 3 }, { id: "c", label: "Straighten", qty: 1, price: 0 }]} />);
    expect(st()).toBe("4 items, total $10.50");
  });
  it("LensbenchShapeRow shows its status", () => {
    render(<LensbenchShapeRow defaultSelected="cat" />);
    expect(st()).toBe("Cat shape");
  });
  it("LensbenchMethodRow shows its status", () => {
    render(<LensbenchMethodRow materials={[{ id: "a", name: "Acetate", methods: [{ id: "a1", label: "Glue", ok: true }, { id: "a2", label: "Solder", ok: false }, { id: "a3", label: "New screw", ok: true }] }, { id: "b", name: "Titanium", methods: [{ id: "b1", label: "Glue", ok: false }, { id: "b2", label: "Solder", ok: true }, { id: "b3", label: "New screw", ok: true }] }]} />);
    expect(st()).toBe("4 of 6 methods offered");
  });
  it("LensbenchPolishRow adds and removes passes within the plan", () => {
    render(<LensbenchPolishRow planned={2} />);
    expect(st()).toBe("No passes done");
    fireEvent.click(screen.getByRole("button", { name: "Add pass" }));
    expect(st()).toBe("1 of 2 passes done");
    fireEvent.click(screen.getByRole("button", { name: "Add pass" }));
    expect(st()).toBe("All 2 passes done");
    expect((screen.getByRole("button", { name: "Add pass" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("LensbenchBagRow toggles an item", () => {
    render(<LensbenchBagRow items={[{ id: "a", name: "Case" }]} />);
    expect(st()).toBe("Nothing in the bag yet");
    fireEvent.click(screen.getByRole("button", { name: "Case" }));
    expect(st()).toBe("All 1 in the bag");
  });
  it("LensbenchTagRow says when tag and bag match", () => {
    render(<LensbenchTagRow tag="214" bag="214" />);
    expect(st()).toBe("Tag 214 matches bag 214");
  });
  it("LensbenchCureRow says Cured once done", () => {
    render(<LensbenchCureRow elapsed={30} cure={30} />);
    expect(st()).toBe("Cured, 30 min done");
  });
  it("LensbenchTiltRow says Level", () => {
    render(<LensbenchTiltRow tiltMm={0} limitMm={1} />);
    expect(st()).toBe("Level");
  });
  it("LensbenchShapeRow asks for a pick", () => {
    render(<LensbenchShapeRow />);
    expect(st()).toBe("Pick a frame shape");
  });
});
