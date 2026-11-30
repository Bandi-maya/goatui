import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FramePickerGallery, DEFAULT_FRAME_STYLES } from "../src/components/frame-picker-gallery";
import { SeasonSwitcherGallery } from "../src/components/season-switcher-gallery";
import { PostcardFlipGallery } from "../src/components/postcard-flip-gallery";
import { GrowthScrubGallery } from "../src/components/growth-scrub-gallery";
import { HerbariumGallery } from "../src/components/herbarium-gallery";
import { StampAlbumGallery } from "../src/components/stamp-album-gallery";
import { PlantShelfGallery } from "../src/components/plant-shelf-gallery";
import { MatchboxLabelsGallery } from "../src/components/matchbox-labels-gallery";
import { HandloomWeavesGallery } from "../src/components/handloom-weaves-gallery";

describe("FramePickerGallery", () => {
  it("renders default frame radios and swaps the treatment", () => {
    const cb = vi.fn();
    render(<FramePickerGallery src="p.jpg" alt="Print" title="Pick a frame" onFrameChange={cb} />);
    expect(screen.getByRole("radio", { name: "Thin black" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Warm mat" }));
    expect(cb).toHaveBeenCalledWith(2);
    expect(screen.getByRole("radio", { name: "Warm mat" })).toHaveAttribute("aria-checked", "true");
  });

  it("accepts custom frame styles", () => {
    render(<FramePickerGallery src="p.jpg" alt="Print" frames={[{ name: "Oak", wrapClassName: "border-8 border-border" }]} />);
    expect(screen.getAllByRole("radio")).toHaveLength(1);
    expect(screen.getByRole("radio", { name: "Oak" })).toBeInTheDocument();
  });
});

describe("SeasonSwitcherGallery", () => {
  const seasons = [
    { name: "Spring", src: "sp.jpg", note: "Wildflowers" },
    { name: "Winter", src: "wi.jpg", note: "Frost" },
  ];

  it("renders season radios and swaps the caption", () => {
    const cb = vi.fn();
    render(<SeasonSwitcherGallery seasons={seasons} onSeasonChange={cb} />);
    expect(screen.getByText("Wildflowers")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Winter" }));
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByRole("radio", { name: "Winter" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("PostcardFlipGallery", () => {
  const postcards = [
    { src: "a.jpg", from: "Varkala", message: "Salt and jasmine.", day: "Day 2" },
    { src: "b.jpg", from: "Tokyo", message: "No menu, no regrets." },
  ];

  it("renders cards and flips on click", () => {
    render(<PostcardFlipGallery postcards={postcards} title="Postcards home" />);
    const btn = screen.getByRole("button", { name: /Postcard from Varkala, tap to read the message/ });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: /Postcard from Varkala, tap to see the photo/ })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("GrowthScrubGallery", () => {
  const stages = [
    { week: "Week 1", note: "Cotyledons open" },
    { week: "Week 3", note: "First true leaves" },
    { week: "Week 5" },
  ];

  it("renders the slider and stage labels", () => {
    render(<GrowthScrubGallery stages={stages} title="Tomato, from seed" />);
    expect(screen.getByText("Cotyledons open")).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Growth stage" })).toBeInTheDocument();
  });

  it("scrubbing changes the stage and reports", () => {
    const cb = vi.fn();
    render(<GrowthScrubGallery stages={stages} onStageChange={cb} />);
    fireEvent.change(screen.getByRole("slider", { name: "Growth stage" }), { target: { value: "1" } });
    expect(cb).toHaveBeenCalledWith(1);
  });
});

describe("HerbariumGallery", () => {
  it("renders specimen cards with latin and whereabouts", () => {
    render(
      <HerbariumGallery
        specimens={[{ common: "Wild turmeric", latin: "Curcuma aromatica", where: "Agumbe", when: "Jul 2025" }]}
        title="Field notebook"
      />
    );
    expect(screen.getByText("Wild turmeric")).toBeInTheDocument();
    expect(screen.getByText("Curcuma aromatica")).toBeInTheDocument();
    expect(screen.getByText("Agumbe · Jul 2025")).toBeInTheDocument();
    expect(screen.getByText("1 specimens pressed and labeled")).toBeInTheDocument();
  });
});

describe("StampAlbumGallery", () => {
  it("renders stamp cards with country and year", () => {
    render(<StampAlbumGallery stamps={[{ name: "Night train", country: "Japan", year: "1974" }]} />);
    expect(screen.getByText("Night train")).toBeInTheDocument();
    expect(screen.getByText("Japan · 1974")).toBeInTheDocument();
    expect(screen.getByText("1 stamps")).toBeInTheDocument();
  });
});

describe("PlantShelfGallery", () => {
  const plants = [
    { name: "Money plant", light: "Indirect", every: 4 },
    { name: "Snake plant", light: "Low", every: 12 },
  ];

  it("renders plants with a live counter and toggles watering", () => {
    const cb = vi.fn();
    render(<PlantShelfGallery plants={plants} onWateredChange={cb} />);
    expect(screen.getByText("0 of 2 watered")).toBeInTheDocument();
    expect(screen.getByText("Indirect light · every 4 days")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Water Money plant" }));
    expect(cb).toHaveBeenCalledWith([0]);
    expect(screen.getByText("1 of 2 watered")).toBeInTheDocument();
  });
});

describe("MatchboxLabelsGallery", () => {
  it("renders labels with brand, origin and year", () => {
    render(<MatchboxLabelsGallery labels={[{ brand: "Hilltop", year: "1962", where: "Sivakasi" }]} />);
    expect(screen.getByText("Hilltop")).toBeInTheDocument();
    expect(screen.getByText("Sivakasi · 1962")).toBeInTheDocument();
    expect(screen.getByText("1 labels")).toBeInTheDocument();
  });
});

describe("HandloomWeavesGallery", () => {
  it("renders weaves with motif and loom chips", () => {
    render(
      <HandloomWeavesGallery
        weaves={[{ name: "Ilkal", state: "Karnataka", motif: "Tope teni border", loom: "Pit loom" }]}
      />
    );
    expect(screen.getByText("Ilkal")).toBeInTheDocument();
    expect(screen.getByText("Karnataka")).toBeInTheDocument();
    expect(screen.getByText("Tope teni border")).toBeInTheDocument();
    expect(screen.getByText("Pit loom")).toBeInTheDocument();
  });
});
