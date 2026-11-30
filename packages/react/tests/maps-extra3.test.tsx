import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RouteChoiceRow } from "../src/components/route-choice-row";
import { TurnInstructionCard } from "../src/components/turn-instruction-card";
import { EtaArrivalBar } from "../src/components/eta-arrival-bar";
import { SavedPlaceRow } from "../src/components/saved-place-row";
import { RecentTripRow } from "../src/components/recent-trip-row";
import { TrafficKeyChip } from "../src/components/traffic-key-chip";
import { TravelModeChips } from "../src/components/travel-mode-chips";
import { LaneGuideStrip } from "../src/components/lane-guide-strip";
import { SpeedLimitSign } from "../src/components/speed-limit-sign";
import { RouteStepsFold } from "../src/components/route-steps-fold";
import { OfflineAreaRow } from "../src/components/offline-area-row";
import { NearbyCategoryRail } from "../src/components/nearby-category-rail";

describe("maps family", () => {
  it("RouteChoiceRow is a radio that selects by click and key", () => {
    const sel = vi.fn();
    render(<RouteChoiceRow duration="24 min" distance="12.4 km" via="Via Ring Road" tag="Fastest" onSelect={sel} />);
    const r = screen.getByRole("radio");
    expect(r.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(r);
    fireEvent.keyDown(r, { key: "Enter" });
    expect(sel).toHaveBeenCalledTimes(2);
    expect(screen.getByText("Fastest")).toBeTruthy();
  });
  it("TurnInstructionCard words the action and the street", () => {
    const { rerender } = render(<TurnInstructionCard kind="left" distance="300 m" street="Mill Lane" then="Then turn right in 120 m" />);
    expect(screen.getByText("Turn left")).toBeTruthy();
    expect(screen.getByText("onto Mill Lane")).toBeTruthy();
    rerender(<TurnInstructionCard kind="arrive" distance="50 m" street="Pier Street" />);
    expect(screen.getByText("at Pier Street")).toBeTruthy();
  });
  it("EtaArrivalBar shows arrival, delay and End", () => {
    const end = vi.fn();
    render(<EtaArrivalBar arrival="18:42" minutesLeft={19} distanceLeft="8.1 km" progress={40} delayMinutes={4} onEnd={end} />);
    expect(screen.getByText("18:42")).toBeTruthy();
    expect(screen.getByText("4 min later than planned")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "End" }));
    expect(end).toHaveBeenCalled();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("40");
  });
  it("SavedPlaceRow names the kind and goes", () => {
    const go = vi.fn();
    render(<SavedPlaceRow name="Home" kind="home" address="14 Elm Road" away="12 min" onGo={go} />);
    expect(screen.getByText("14 Elm Road, 12 min away")).toBeTruthy();
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Go to Home" }));
    expect(go).toHaveBeenCalled();
  });
  it("RecentTripRow shows trips only when more than one", () => {
    const { rerender } = render(<RecentTripRow destination="Harbor Cafe" when="Yesterday" times={3} />);
    expect(screen.getByText("3 trips")).toBeTruthy();
    rerender(<RecentTripRow destination="Harbor Cafe" when="Yesterday" times={1} from="Home" />);
    expect(screen.queryByText("1 trips")).toBeNull();
    expect(screen.getByText("From Home, Yesterday")).toBeTruthy();
  });
  it("TrafficKeyChip words each level", () => {
    render(<TrafficKeyChip level="heavy" detail="+6 min" />);
    expect(screen.getByText("Heavy traffic, +6 min")).toBeTruthy();
  });
  it("TravelModeChips selects with click and arrow keys", () => {
    const ch = vi.fn();
    render(<TravelModeChips modes={[{ mode: "drive", time: "24 min" }, { mode: "walk", time: "2 h" }, { mode: "cycle", time: "52 min" }]} onValueChange={ch} />);
    const drive = screen.getByRole("radio", { name: /Drive/ });
    expect(drive.getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(drive, { key: "ArrowRight" });
    expect(ch).toHaveBeenLastCalledWith("walk");
    fireEvent.click(screen.getByRole("radio", { name: /Cycle/ }));
    expect(ch).toHaveBeenLastCalledWith("cycle");
  });
  it("LaneGuideStrip names the lanes to use", () => {
    render(<LaneGuideStrip lanes={[{ arrow: "left", active: false }, { arrow: "straight", active: true }, { arrow: "straight-right", active: true }, { arrow: "right", active: false }]} />);
    expect(screen.getByText("Use lanes 2 and 3 of 4")).toBeTruthy();
    expect(screen.getByLabelText("Lane 2, straight, use this lane")).toBeTruthy();
  });
  it("SpeedLimitSign flags speeding", () => {
    const { rerender } = render(<SpeedLimitSign limit={50} speed={48} />);
    expect(screen.getByText("Within the limit")).toBeTruthy();
    rerender(<SpeedLimitSign limit={50} speed={58} />);
    expect(screen.getByText("Over the limit by 8")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Speed limit 50 km/h" })).toBeTruthy();
  });
  it("RouteStepsFold expands and collapses", () => {
    render(<RouteStepsFold summary="24 min, 12.4 km" steps={[{ id: "1", text: "Head north", distance: "200 m" }, { id: "2", text: "Turn left", distance: "1.2 km" }]} />);
    expect(screen.queryByText("Head north")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /24 min/ }));
    expect(screen.getByText("Head north")).toBeTruthy();
    expect(screen.getByRole("button", { name: /24 min/ }).getAttribute("aria-expanded")).toBe("true");
  });
  it("OfflineAreaRow offers the button that fits the state", () => {
    const dl = vi.fn();
    const { rerender } = render(<OfflineAreaRow area="Harbor Town" size="180 MB" state="not-saved" onDownload={dl} />);
    fireEvent.click(screen.getByRole("button", { name: "Download Harbor Town" }));
    expect(dl).toHaveBeenCalled();
    rerender(<OfflineAreaRow area="Harbor Town" size="180 MB" state="downloading" progress={42} />);
    expect(screen.getByText("180 MB, Downloading 42%")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("42");
    rerender(<OfflineAreaRow area="Harbor Town" size="180 MB" state="saved" />);
    expect(screen.getByRole("button", { name: "Remove Harbor Town" })).toBeTruthy();
  });
  it("NearbyCategoryRail picks and clears a category", () => {
    const ch = vi.fn();
    render(<NearbyCategoryRail categories={[{ id: "fuel", label: "Fuel", count: 4 }, { id: "cafe", label: "Cafes", count: 11 }]} onValueChange={ch} />);
    fireEvent.click(screen.getByRole("button", { name: /Fuel/ }));
    expect(ch).toHaveBeenLastCalledWith("fuel");
    fireEvent.click(screen.getByRole("button", { name: /Fuel/ }));
    expect(ch).toHaveBeenLastCalledWith(null);
    expect(screen.getByRole("button", { name: "Scroll categories left" })).toBeTruthy();
  });
});
