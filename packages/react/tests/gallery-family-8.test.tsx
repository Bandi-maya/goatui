import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ExhibitWallGallery } from "../src/components/exhibit-wall-gallery";
import { StickyDateGallery } from "../src/components/sticky-date-gallery";
import { ListingCardsGallery } from "../src/components/listing-cards-gallery";
import { PhotoEssayGallery } from "../src/components/photo-essay-gallery";
import { ContactSheetGallery } from "../src/components/contact-sheet-gallery";
import { LookbookHotspotsGallery } from "../src/components/lookbook-hotspots-gallery";

const exhibits = [
  { src: "e1.jpg", title: "Still water, first light", medium: "Archival pigment print", year: "2024" },
  { src: "e2.jpg", title: "Dune line study", medium: "Silver gelatin print", year: "2023" },
];

const groups = [
  { label: "November 2026", slides: [{ src: "a.jpg", alt: "Alpha" }, { src: "b.jpg", alt: "Beta" }] },
  { label: "October 2026", slides: [{ src: "c.jpg", alt: "Gamma" }] },
];

const listings = [
  { title: "Cliff cottage", price: "Rs 3,400", rating: "4.9", photos: ["l1a.jpg", "l1b.jpg"] },
  { title: "Pine cabin", price: "Rs 2,850", rating: "4.8", photos: ["l2a.jpg", "l2b.jpg"] },
];

const blocks = [
  { type: "heading", text: "A week on the coast road" },
  { type: "photo", src: "p1.jpg", alt: "North coast", caption: "Day one." },
  { type: "quote", text: "The road does not hurry." },
  { type: "pair", left: { src: "p2.jpg", alt: "Cafe", caption: "Chai stop." }, right: { src: "p3.jpg", alt: "Dunes" } },
] as const;

const frames = [
  { src: "f1.jpg", title: "Alpha", label: "01A" },
  { src: "f2.jpg", title: "Beta", label: "02A" },
  { src: "f3.jpg", title: "Gamma", label: "03A" },
];

const hotspots = [
  { x: 30, y: 22, item: "Waxed field jacket", price: "Rs 4,200" },
  { x: 62, y: 50, item: "Canvas market tote", price: "Rs 1,850" },
];

describe("ExhibitWallGallery", () => {
  it("renders framed exhibits with placards", () => {
    render(<ExhibitWallGallery exhibits={exhibits} />);
    expect(screen.getByAltText("Still water, first light")).toBeInTheDocument();
    expect(screen.getByText("Archival pigment print, 2024")).toBeInTheDocument();
  });
});

describe("StickyDateGallery", () => {
  it("renders group headers and photos", () => {
    render(<StickyDateGallery groups={groups} />);
    expect(screen.getByText("November 2026")).toBeInTheDocument();
    expect(screen.getByText("October 2026")).toBeInTheDocument();
    expect(screen.getByAltText("Gamma")).toBeInTheDocument();
  });
});

describe("ListingCardsGallery", () => {
  it("renders listings with price and rating", () => {
    render(<ListingCardsGallery listings={listings} />);
    expect(screen.getByText("Cliff cottage")).toBeInTheDocument();
    expect(screen.getByText("Rs 3,400")).toBeInTheDocument();
    expect(screen.getByText("4.9")).toBeInTheDocument();
  });

  it("saving a card toggles aria-pressed and reports", () => {
    const cb = vi.fn();
    render(<ListingCardsGallery listings={listings} onSavedChange={cb} />);
    const btn = screen.getByRole("button", { name: "Save Pine cabin" });
    fireEvent.click(btn);
    expect(cb).toHaveBeenCalledWith(["Pine cabin"]);
    expect(screen.getByRole("button", { name: "Remove Pine cabin from saved" })).toHaveAttribute("aria-pressed", "true");
  });

  it("honors controlled saved list", () => {
    render(<ListingCardsGallery listings={listings} saved={["Cliff cottage"]} />);
    expect(screen.getByRole("button", { name: "Remove Cliff cottage from saved" })).toBeInTheDocument();
  });
});

describe("PhotoEssayGallery", () => {
  it("renders all block types", () => {
    render(<PhotoEssayGallery blocks={[...blocks]} />);
    expect(screen.getByText("A week on the coast road")).toBeInTheDocument();
    expect(screen.getByAltText("North coast")).toBeInTheDocument();
    expect(screen.getByText("The road does not hurry.")).toBeInTheDocument();
    expect(screen.getByAltText("Dunes")).toBeInTheDocument();
  });
});

describe("ContactSheetGallery", () => {
  it("renders frames with a live pick counter", () => {
    render(<ContactSheetGallery frames={frames} title="Roll 12" />);
    expect(screen.getByText("Roll 12")).toBeInTheDocument();
    expect(screen.getByText("0 picked")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Frame 01A, Alpha" })).toHaveAttribute("aria-pressed", "false");
  });

  it("toggling picks updates the counter and reports; clear resets", () => {
    const cb = vi.fn();
    render(<ContactSheetGallery frames={frames} defaultPicks={[1]} onPicksChange={cb} />);
    expect(screen.getByText("1 picked")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Frame 01A, Alpha" }));
    expect(cb).toHaveBeenCalledWith([0, 1]);
    expect(screen.getByText("2 picked")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear picks" }));
    expect(cb).toHaveBeenCalledWith([]);
    expect(screen.getByText("0 picked")).toBeInTheDocument();
  });
});

describe("LookbookHotspotsGallery", () => {
  it("renders a dot per hotspot with the header", () => {
    render(<LookbookHotspotsGallery src="look.jpg" alt="Lookbook" hotspots={hotspots} title="Look 03" />);
    expect(screen.getByText("Look 03")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Waxed field jacket, Rs 4,200" })).toBeInTheDocument();
    expect(screen.getByText("2 pieces tagged · hover the dots")).toBeInTheDocument();
  });

  it("clicking a dot activates its tag and reports", () => {
    const cb = vi.fn();
    render(<LookbookHotspotsGallery src="look.jpg" alt="Lookbook" hotspots={hotspots} onActiveChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Canvas market tote, Rs 1,850" }));
    expect(cb).toHaveBeenCalledWith(1);
  });
});
