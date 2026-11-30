import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RouteStopsGallery } from "../src/components/route-stops-gallery";
import { TicketStubGallery } from "../src/components/ticket-stub-gallery";
import { GearChecklistGallery } from "../src/components/gear-checklist-gallery";

const stops = [
  { src: "s1.jpg", name: "Fort Kochi", note: "Chinese nets at first light", km: "0 km" },
  { src: "s2.jpg", name: "Munnar", note: "Tea slopes above the clouds", km: "128 km" },
  { src: "s3.jpg", name: "Varkala", km: "342 km" },
];

const stubs = [
  { src: "t1.jpg", route: "BLR > NRT", event: "Design Systems Tokyo", date: "14 Jan", seat: "Row C · 21" },
  { src: "t2.jpg", event: "Type Foundry Show", date: "02 Feb" },
];

describe("RouteStopsGallery", () => {
  it("renders numbered stops with notes and distance chips", () => {
    render(<RouteStopsGallery stops={stops} title="Four days down the coast" />);
    expect(screen.getByText("Four days down the coast")).toBeInTheDocument();
    expect(screen.getByText("3 stops")).toBeInTheDocument();
    expect(screen.getByText("Tea slopes above the clouds")).toBeInTheDocument();
    expect(screen.getByText("342 km")).toBeInTheDocument();
    expect(screen.getByAltText("Munnar")).toBeInTheDocument();
  });

  it("uses a default subtitle", () => {
    render(<RouteStopsGallery stops={stops} />);
    expect(screen.getByText("3 stops")).toBeInTheDocument();
  });
});

describe("TicketStubGallery", () => {
  it("renders stubs with route, date and seat", () => {
    render(<TicketStubGallery stubs={stubs} title="Booked" />);
    expect(screen.getByText("Booked")).toBeInTheDocument();
    expect(screen.getByText("BLR > NRT")).toBeInTheDocument();
    expect(screen.getByText("Row C · 21")).toBeInTheDocument();
    expect(screen.getByText("Type Foundry Show")).toBeInTheDocument();
    expect(screen.getByText("2 stubs")).toBeInTheDocument();
  });
});

describe("GearChecklistGallery", () => {
  const items = ["Trail shoes", "Rain shell", "Headlamp"];

  it("renders items with a live counter", () => {
    render(<GearChecklistGallery items={items} title="Pack" subtitle="Two nights" />);
    expect(screen.getByText("0 of 3 packed")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Rain shell" })).toHaveAttribute("aria-pressed", "false");
  });

  it("toggling updates the counter and reports", () => {
    const cb = vi.fn();
    render(<GearChecklistGallery items={items} defaultPacked={[2]} onPackedChange={cb} />);
    expect(screen.getByText("1 of 3 packed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Trail shoes" }));
    expect(cb).toHaveBeenCalledWith([0, 2]);
    expect(screen.getByText("2 of 3 packed")).toBeInTheDocument();
  });

  it("honors controlled packed list", () => {
    render(<GearChecklistGallery items={items} packed={[1]} />);
    expect(screen.getByRole("button", { name: "Rain shell" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("1 of 3 packed")).toBeInTheDocument();
  });
});
