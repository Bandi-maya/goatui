import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import { formatDistance, formatDuration, haversine } from "../src/lib/geo";
import { LocationPickerCard } from "../src/components/location-picker-card";
import { AddressAutocompleteList, type AddressSuggestion } from "../src/components/address-autocomplete-list";
import { PlaceResultRow } from "../src/components/place-result-row";
import { RouteStepsList } from "../src/components/route-steps-list";
import { DistanceEtaPill } from "../src/components/distance-eta-pill";
import { MapMarkerLabel } from "../src/components/map-marker-label";
import { SavedPlaceChips } from "../src/components/saved-place-chips";
import { StoreLocatorItem } from "../src/components/store-locator-item";
import { DeliveryRadiusSlider } from "../src/components/delivery-radius-slider";
import { LiveTrackingCard } from "../src/components/live-tracking-card";
import { GeofenceBadge } from "../src/components/geofence-badge";
import { PinDropSheet } from "../src/components/pin-drop-sheet";

describe("geo helpers", () => {
  it("formats distance", () => {
    expect(formatDistance(0)).toBe("0 m");
    expect(formatDistance(4)).toBe("10 m");
    expect(formatDistance(850)).toBe("850 m");
    expect(formatDistance(1234)).toBe("1.2 km");
    expect(formatDistance(15400)).toBe("15 km");
    expect(formatDistance(-5)).toBe("0 m");
    expect(formatDistance(1609.344, "imperial")).toBe("1.0 mi");
    expect(formatDistance(30, "imperial")).toBe("100 ft");
    expect(formatDistance(32000, "imperial")).toBe("20 mi");
  });
  it("formats duration", () => {
    expect(formatDuration(45)).toBe("45 sec");
    expect(formatDuration(420)).toBe("7 min");
    expect(formatDuration(3900)).toBe("1 hr 5 min");
    expect(formatDuration(7200)).toBe("2 hr");
  });
  it("haversine", () => {
    expect(haversine({ lat: 0, lng: 0 }, { lat: 0, lng: 0 })).toBe(0);
    const d = haversine({ lat: 51.5007, lng: -0.1246 }, { lat: 48.8584, lng: 2.2945 });
    expect(d / 1000).toBeGreaterThan(330); expect(d / 1000).toBeLessThan(350);
  });
});

describe("LocationPickerCard", () => {
  it("shows the value and fires actions", () => {
    const change = vi.fn(), cur = vi.fn();
    render(<LocationPickerCard value={{ label: "Home", address: "1 Main St" }} onChangeClick={change} onUseCurrent={cur} />);
    expect(screen.getByRole("group", { name: "Location" })).toBeInTheDocument();
    expect(screen.getByText("1 Main St")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Change" })); expect(change).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Use my location" })); expect(cur).toHaveBeenCalled();
  });
  it("empty, locating and error states", () => {
    render(<LocationPickerCard onChangeClick={() => {}} onUseCurrent={() => {}} locating error="Blocked" />);
    expect(screen.getByText("No location chosen")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Choose" })).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Locating..." });
    expect(b).toBeDisabled(); expect(b).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Blocked");
  });
  it("custom preview replaces the drawn one", () => {
    render(<LocationPickerCard preview={<div>my map</div>} />);
    expect(screen.getByText("my map")).toBeInTheDocument();
  });
});

describe("AddressAutocompleteList", () => {
  const sugg: AddressSuggestion[] = [{ id: "1", primary: "12 Oak Street", secondary: "Austin" }, { id: "2", primary: "12 Oak Avenue" }];
  function H({ onSelect = () => {}, s = sugg, loading = false }: { onSelect?: (s: AddressSuggestion) => void; s?: AddressSuggestion[]; loading?: boolean }) {
    const [v, setV] = React.useState("");
    return <AddressAutocompleteList label="Address" value={v} onValueChange={setV} suggestions={s} onSelect={(x) => { setV(x.primary); onSelect(x); }} loading={loading} />;
  }
  it("is closed until text, then lists with highlight and count", () => {
    render(<H />);
    const input = screen.getByRole("combobox", { name: "Address" });
    expect(input).toHaveAttribute("aria-expanded", "false");
    fireEvent.change(input, { target: { value: "12 oak" } });
    expect(input).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    expect(screen.getAllByText("12 Oak")[0].tagName).toBe("STRONG");
    expect(screen.getByRole("status")).toHaveTextContent("2 suggestions");
  });
  it("arrow keys, enter, escape", () => {
    const pick = vi.fn();
    render(<H onSelect={pick} />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "12" } });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(screen.getAllByRole("option")[0]).toHaveAttribute("aria-selected", "true");
    expect(input.getAttribute("aria-activedescendant")).toBe(screen.getAllByRole("option")[0].id);
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(screen.getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(pick).toHaveBeenCalledWith(sugg[1]);
    expect(input).toHaveAttribute("aria-expanded", "false");
    fireEvent.change(input, { target: { value: "1" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(input).toHaveAttribute("aria-expanded", "false");
  });
  it("click picks; empty and loading text", () => {
    const pick = vi.fn();
    const { rerender } = render(<AddressAutocompleteList label="A" value="zz" onValueChange={() => {}} suggestions={[]} onSelect={pick} />);
    fireEvent.focus(screen.getByRole("combobox"));
    expect(screen.getByText("No matches")).toBeInTheDocument();
    rerender(<AddressAutocompleteList label="A" value="zz" onValueChange={() => {}} suggestions={[]} onSelect={pick} loading />);
    expect(screen.getAllByText("Searching...").length).toBeGreaterThan(0);
    rerender(<AddressAutocompleteList label="A" value="12" onValueChange={() => {}} suggestions={sugg} onSelect={pick} />);
    fireEvent.click(screen.getAllByRole("option")[0]);
    expect(pick).toHaveBeenCalledWith(sugg[0]);
  });
});

describe("PlaceResultRow", () => {
  it("static row shows details", () => {
    render(<PlaceResultRow name="Cafe Nero" category="Cafe" address="3 High St" distance="400 m" rating={4.26} status="Open until 9 PM" statusTone="open" />);
    expect(screen.getByText("Cafe · 3 High St")).toBeInTheDocument();
    expect(screen.getByText("4.3")).toBeInTheDocument();
    expect(screen.getByText("Open until 9 PM")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("button row selects", () => {
    const sel = vi.fn();
    render(<PlaceResultRow name="X" onSelect={sel} selected />);
    const b = screen.getByRole("button"); expect(b).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(b); expect(sel).toHaveBeenCalled();
  });
});

describe("RouteStepsList", () => {
  const steps = [{ id: "a", instruction: "Head north", distanceMeters: 200 }, { id: "b", instruction: "Turn left on Elm", maneuver: "left" as const, distanceMeters: 1500, durationSeconds: 120 }, { id: "c", instruction: "Arrive" }];
  it("marks current and done, formats", () => {
    render(<RouteStepsList steps={steps} currentIndex={1} />);
    const items = screen.getAllByRole("listitem");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[0]).not.toHaveAttribute("aria-current");
    expect(items[0]).toHaveTextContent("Done: Head north");
    expect(items[1]).toHaveTextContent("1.5 km · 2 min");
    expect(screen.getByRole("list", { name: "Route steps" })).toBeInTheDocument();
  });
  it("no current index means nothing is done", () => {
    render(<RouteStepsList steps={steps} units="imperial" />);
    expect(screen.queryByText("Done:", { exact: false })).toBeNull();
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("0.1 mi");
  });
});

describe("DistanceEtaPill", () => {
  it("shows mode for screen readers, time, distance and arrival", () => {
    render(<DistanceEtaPill mode="walk" durationSeconds={600} distanceMeters={800} arrival={new Date(2026, 0, 1, 18, 40)} locale="en-US" />);
    const pill = screen.getByText(/10 min · 800 m/);
    expect(pill).toHaveTextContent("Walking: 10 min · 800 m");
    expect(pill).toHaveTextContent("arrives 6:40 PM");
  });
  it("defaults to driving and handles partial data", () => {
    render(<DistanceEtaPill distanceMeters={3400} />);
    expect(screen.getByText(/3.4 km/)).toHaveTextContent("Driving: 3.4 km");
  });
});

describe("MapMarkerLabel", () => {
  it("static marker", () => {
    render(<MapMarkerLabel label="Depot" subtitle="3 vans" index={2} />);
    expect(screen.getByText("Depot")).toBeInTheDocument(); expect(screen.getByText("3 vans")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("button marker toggles state", () => {
    const sel = vi.fn();
    render(<MapMarkerLabel label="Depot" onSelect={sel} selected tone="accent" />);
    const b = screen.getByRole("button", { name: /Depot/ }); expect(b).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(b); expect(sel).toHaveBeenCalled();
  });
});

describe("SavedPlaceChips", () => {
  const places = [{ id: "h", label: "Home", kind: "home" as const, address: "1 A St" }, { id: "w", label: "Work", kind: "work" as const }];
  it("selects, removes, adds", () => {
    const sel = vi.fn(), rm = vi.fn(), add = vi.fn();
    render(<SavedPlaceChips places={places} selectedId="h" onSelect={sel} onRemove={rm} onAdd={add} />);
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Work" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Work" })); expect(sel).toHaveBeenCalledWith(places[1]);
    fireEvent.click(screen.getByRole("button", { name: "Remove Home" })); expect(rm).toHaveBeenCalledWith(places[0]);
    fireEvent.click(screen.getByRole("button", { name: "Add place" })); expect(add).toHaveBeenCalled();
    expect(screen.getByRole("group", { name: "Saved places" })).toBeInTheDocument();
  });
  it("hides remove and add when not given", () => {
    render(<SavedPlaceChips places={places} onSelect={() => {}} />);
    expect(screen.queryByRole("button", { name: /Remove/ })).toBeNull();
    expect(screen.queryByRole("button", { name: "Add place" })).toBeNull();
  });
});

describe("StoreLocatorItem", () => {
  it("renders details and links", () => {
    render(<ul><StoreLocatorItem name="Main Store" address="9 Park Rd" distance="2.1 km" open hours="until 8 PM" phone="+1 (555) 010-2000" services={["Pickup", "Returns"]} directionsHref="https://example.com/dir" selected /></ul>);
    expect(screen.getByRole("listitem", { current: true })).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Call/ })).toHaveAttribute("href", "tel:+15550102000");
    const dir = screen.getByRole("link", { name: /Directions to Main Store/ });
    expect(dir).toHaveAttribute("target", "_blank"); expect(dir).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("list", { name: "Services" })).toHaveTextContent("PickupReturns");
  });
  it("closed text and select button", () => {
    const sel = vi.fn();
    render(<ul><StoreLocatorItem name="S" address="A" open={false} onSelect={sel} /></ul>);
    expect(screen.getByText("Closed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "S" })); expect(sel).toHaveBeenCalled();
  });
});

describe("DeliveryRadiusSlider", () => {
  it("uncontrolled changes and reports", () => {
    const on = vi.fn();
    render(<DeliveryRadiusSlider defaultValue={5} onValueChange={on} helper={(v) => `Fee ${v * 2}`} />);
    const r = screen.getByRole("slider", { name: "Delivery radius" });
    expect(r).toHaveValue("5"); expect(r).toHaveAttribute("aria-valuetext", "5 kilometers");
    expect(screen.getByText("Fee 10")).toBeInTheDocument();
    fireEvent.change(r, { target: { value: "8" } });
    expect(on).toHaveBeenCalledWith(8); expect(screen.getByText("Fee 16")).toBeInTheDocument();
    expect(screen.getByText("8 km", { selector: "output" })).toBeInTheDocument();
  });
  it("controlled value wins and miles label", () => {
    render(<DeliveryRadiusSlider value={3} unit="mi" min={1} max={10} />);
    const r = screen.getByRole("slider");
    fireEvent.change(r, { target: { value: "7" } });
    expect(r).toHaveValue("3"); expect(r).toHaveAttribute("aria-valuetext", "3 miles");
  });
  it("min defaults the value", () => {
    render(<DeliveryRadiusSlider min={2} max={4} />);
    expect(screen.getByRole("slider")).toHaveValue("2");
  });
});

describe("LiveTrackingCard", () => {
  const now = new Date(2026, 0, 1, 12, 0, 0);
  it("shows status, eta, progress and age", () => {
    render(<LiveTrackingCard title="Order 12" status="en-route" eta="12:20 PM" progress={140} subject="Sam" lastUpdated={new Date(now.getTime() - 30000)} now={now} />);
    expect(screen.getByRole("status")).toHaveTextContent("On the way");
    expect(screen.getByText("12:20 PM")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("Updated 30 sec ago")).toBeInTheDocument();
  });
  it("stale update drops the ETA and warns", () => {
    render(<LiveTrackingCard title="Order 12" status="en-route" eta="12:20 PM" lastUpdated={new Date(now.getTime() - 600000)} now={now} />);
    expect(screen.queryByText("12:20 PM")).toBeNull();
    expect(screen.getByText(/Last update 10 min ago/)).toBeInTheDocument();
  });
  it("arrived and offline, actions slot", () => {
    const { rerender } = render(<LiveTrackingCard title="T" status="arrived" eta="x" lastUpdated={new Date(now.getTime() - 900000)} now={now} actions={<button>Call</button>} />);
    expect(screen.getByRole("status")).toHaveTextContent("Arrived");
    expect(screen.queryByText(/out of date/)).toBeNull();
    expect(screen.getByRole("button", { name: "Call" })).toBeInTheDocument();
    rerender(<LiveTrackingCard title="T" status="offline" eta="x" />);
    expect(screen.getByRole("status")).toHaveTextContent("Signal lost");
    expect(screen.queryByText("x")).toBeNull();
  });
});

describe("GeofenceBadge", () => {
  it("words per state with zone", () => {
    const { rerender } = render(<GeofenceBadge state="inside" zone="Downtown" />);
    expect(screen.getByRole("status")).toHaveTextContent("Inside Downtown");
    rerender(<GeofenceBadge state="exiting" zone="Downtown" />); expect(screen.getByRole("status")).toHaveTextContent("Leaving Downtown");
    rerender(<GeofenceBadge state="entering" />); expect(screen.getByRole("status")).toHaveTextContent("Entering");
    rerender(<GeofenceBadge state="outside" zone="Z" />); expect(screen.getByRole("status")).toHaveTextContent("Outside Z");
    rerender(<GeofenceBadge state="unknown" zone="Z" />); expect(screen.getByRole("status")).toHaveTextContent(/^Location unknown$/);
  });
});

describe("PinDropSheet", () => {
  it("renders nothing when closed", () => {
    render(<PinDropSheet open={false} onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("opens modal, focuses confirm, confirms and cancels", () => {
    const ok = vi.fn(), no = vi.fn();
    render(<PinDropSheet open onConfirm={ok} onCancel={no} address="5 Elm St" coordinates={{ lat: 1.234567, lng: 2.5 }} />);
    const d = screen.getByRole("dialog", { name: "Confirm this spot" });
    expect(d).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "Confirm location" })).toHaveFocus();
    expect(screen.getByText("1.23457, 2.50000")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Confirm location" })); expect(ok).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" })); expect(no).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(d, { key: "Escape" }); expect(no).toHaveBeenCalledTimes(2);
    fireEvent.click(document.querySelector("[data-backdrop]")!); expect(no).toHaveBeenCalledTimes(3);
  });
  it("resolving disables confirm; no address text", () => {
    const { rerender } = render(<PinDropSheet open resolving onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByRole("button", { name: "Confirm location" })).toBeDisabled();
    expect(screen.getByText("Finding the address...")).toBeInTheDocument();
    rerender(<PinDropSheet open onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByText("No address found for this spot")).toBeInTheDocument();
  });
  it("traps Tab and restores focus on close", () => {
    function W() { const [o, setO] = React.useState(false); return <><button onClick={() => setO(true)}>open</button><PinDropSheet open={o} onConfirm={() => {}} onCancel={() => setO(false)} address="a" /></>; }
    render(<W />);
    const opener = screen.getByRole("button", { name: "open" });
    opener.focus(); fireEvent.click(opener);
    const confirm = screen.getByRole("button", { name: "Confirm location" }), cancel = screen.getByRole("button", { name: "Cancel" });
    expect(confirm).toHaveFocus();
    fireEvent.keyDown(confirm, { key: "Tab" });
    expect(cancel).toHaveFocus();
    cancel.focus(); fireEvent.keyDown(cancel, { key: "Tab", shiftKey: true }); // first is Cancel
    expect(confirm).toHaveFocus();
    fireEvent.click(cancel);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
  });
});
