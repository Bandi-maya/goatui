import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { GroupRideStartRow } from "../src/components/group-ride-start-row";
import { RouteElevationProfileStrip } from "../src/components/route-elevation-profile-strip";
import { PaceGroupChip } from "../src/components/pace-group-chip";
import { RideLeaderNoteRow } from "../src/components/ride-leader-note-row";
import { RegroupPointRow } from "../src/components/regroup-point-row";
import { JerseyOrderSizeRow } from "../src/components/jersey-order-size-row";
import { CafeStopRow } from "../src/components/cafe-stop-row";
import { SlipstreamRotationRow } from "../src/components/slipstream-rotation-row";
import { HandSignalLegendCard } from "../src/components/hand-signal-legend-card";
import { RiderWaiverStatusRow } from "../src/components/rider-waiver-status-row";
import { ClimbCategoryRow } from "../src/components/climb-category-row";
import { RoadSurfaceMixTile } from "../src/components/road-surface-mix-tile";

describe("GroupRideStartRow", () => {
  it("joins", () => {
    const onJoin = vi.fn();
    render(<GroupRideStartRow onJoin={onJoin} />);
    fireEvent.click(screen.getByRole("button", { name: "Join ride" }));
    expect(onJoin).toHaveBeenCalledOnce();
  });
});
describe("RouteElevationProfileStrip", () => {
  it("sums climbing", () => {
    render(<RouteElevationProfileStrip points={[{ km: 0, metres: 10 }, { km: 5, metres: 110 }, { km: 10, metres: 60 }, { km: 15, metres: 100 }]} />);
    expect(screen.getByRole("img", { name: /140 metres of climbing over 15 kilometres/ })).toBeTruthy();
  });
});
describe("PaceGroupChip", () => {
  it("renders group and speed", () => {
    render(<PaceGroupChip group="A" speedKph="32 to 35 km/h" />);
    expect(screen.getByText("Group A")).toBeTruthy();
    expect(screen.getByText("32 to 35 km/h")).toBeTruthy();
  });
});
describe("RideLeaderNoteRow", () => {
  it("renders note", () => {
    render(<RideLeaderNoteRow leader="Nandini Shah" note="Mudguards please." />);
    expect(screen.getByRole("note")).toBeTruthy();
    expect(screen.getByText("Mudguards please.")).toBeTruthy();
  });
});
describe("RegroupPointRow", () => {
  it("renders km and rule", () => {
    render(<RegroupPointRow atKm={41} place="Hilltop shelter" rule="Wait for everyone" />);
    expect(screen.getByText("41 km")).toBeTruthy();
    expect(screen.getByText(/Wait for everyone/)).toBeTruthy();
  });
});
describe("JerseyOrderSizeRow", () => {
  it("selects size and disables sold out", () => {
    const onSizeChange = vi.fn();
    render(<JerseyOrderSizeRow soldOut={["XS"]} defaultSize="M" onSizeChange={onSizeChange} />);
    expect((screen.getByRole("radio", { name: "XS" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "L" }));
    expect(onSizeChange).toHaveBeenCalledWith("L");
    expect(screen.getByRole("radio", { name: "L" }).getAttribute("aria-checked")).toBe("true");
  });
});
describe("CafeStopRow", () => {
  it("shows rack state", () => {
    const { rerender } = render(<CafeStopRow hasBikeRacks />);
    expect(screen.getByText("Bike racks")).toBeTruthy();
    rerender(<CafeStopRow hasBikeRacks={false} />);
    expect(screen.getByText("No racks")).toBeTruthy();
  });
});
describe("SlipstreamRotationRow", () => {
  it("shows turn length and riders", () => {
    render(<SlipstreamRotationRow turnKm={2} groupSize={6} next="Isha Reddy" />);
    expect(screen.getByText("2 km")).toBeTruthy();
    expect(screen.getByText("6 riders")).toBeTruthy();
    expect(screen.getByText("Isha Reddy")).toBeTruthy();
  });
});
describe("HandSignalLegendCard", () => {
  it("renders signals", () => {
    render(<HandSignalLegendCard signals={[{ signal: "Point down", meaning: "Hazard" }]} />);
    expect(screen.getByText("Point down")).toBeTruthy();
    expect(screen.getByText("Hazard")).toBeTruthy();
  });
});
describe("RiderWaiverStatusRow", () => {
  it("sends link only when missing", () => {
    const onSendLink = vi.fn();
    const { rerender } = render(<RiderWaiverStatusRow waiverSigned={false} onSendLink={onSendLink} />);
    fireEvent.click(screen.getByRole("button", { name: "Send link" }));
    expect(onSendLink).toHaveBeenCalledOnce();
    rerender(<RiderWaiverStatusRow waiverSigned />);
    expect(screen.queryByRole("button", { name: "Send link" })).toBeNull();
    expect(screen.getByText("Waiver signed")).toBeTruthy();
  });
});
describe("ClimbCategoryRow", () => {
  it("renders category and gradient", () => {
    const { rerender } = render(<ClimbCategoryRow category="3" gradientPct={6.2} lengthKm={4.8} />);
    expect(screen.getByText("Cat 3")).toBeTruthy();
    expect(screen.getByText(/6.2% average/)).toBeTruthy();
    rerender(<ClimbCategoryRow category="HC" />);
    expect(screen.getByText("HC")).toBeTruthy();
  });
});
describe("RoadSurfaceMixTile", () => {
  it("labels the split", () => {
    render(<RoadSurfaceMixTile tarmacPct={70} gravelPct={25} cobblesPct={5} />);
    expect(screen.getByRole("img", { name: "70% tarmac, 25% gravel, 5% cobbles" })).toBeTruthy();
  });
});
