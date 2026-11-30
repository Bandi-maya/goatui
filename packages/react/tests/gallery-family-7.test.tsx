import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { FluidExpandingGallery } from "../src/components/fluid-expanding-gallery";
import { WalletStackGallery } from "../src/components/wallet-stack-gallery";
import { FilmRollGallery } from "../src/components/film-roll-gallery";
import { ProjectFilterGrid } from "../src/components/project-filter-grid";
import { SnapStoryGallery } from "../src/components/snap-story-gallery";
import { StickyStepsGallery } from "../src/components/sticky-steps-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "two" },
  { src: "d.jpg", alt: "Delta", title: "Delta", tag: "three" },
];

const projects = [
  { src: "p1.jpg", title: "Fieldnotes dashboard", category: "Web", meta: "2026" },
  { src: "p2.jpg", title: "Klarheit identity", category: "Brand", meta: "2025" },
  { src: "p3.jpg", title: "Trailhead app", category: "Mobile", meta: "2026" },
];

const steps = [
  { src: "s1.jpg", title: "Arrive early", body: "The jetty is empty before seven." },
  { src: "s2.jpg", title: "Take the loop", body: "Watch for the yellow blazes." },
  { src: "s3.jpg", title: "Cross at the stones", body: "Knee-deep after rain." },
];

describe("FluidExpandingGallery", () => {
  it("renders a button per slide, all collapsed", () => {
    render(<FluidExpandingGallery slides={slides} />);
    expect(screen.getAllByRole("button")).toHaveLength(4);
    expect(screen.getByRole("button", { name: "Expand Alpha" })).toHaveAttribute("aria-expanded", "false");
  });

  it("clicking opens and re-clicking folds back", () => {
    render(<FluidExpandingGallery slides={slides} />);
    const btn = screen.getByRole("button", { name: "Expand Beta" });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Collapse Beta" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Collapse Beta" }));
    expect(screen.getByRole("button", { name: "Expand Beta" })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("WalletStackGallery", () => {
  it("shows the front title and steps with chevrons", () => {
    const cb = vi.fn();
    render(<WalletStackGallery slides={slides} onIndexChange={cb} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("clicking a card brings it to the front", () => {
    render(<WalletStackGallery slides={slides} />);
    fireEvent.click(screen.getByRole("button", { name: "Bring Gamma to front" }));
    expect(screen.getByText("Gamma")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bring Gamma to front" })).toHaveAttribute("aria-current", "true");
  });

  it("wraps around from the last card", () => {
    const cb = vi.fn();
    render(<WalletStackGallery slides={slides} defaultIndex={3} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(cb).toHaveBeenCalledWith(0);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });
});

describe("FilmRollGallery", () => {
  it("renders the strip and the first enlarged frame", () => {
    render(<FilmRollGallery slides={slides} />);
    expect(screen.getByRole("button", { name: "Enlarge Alpha" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Frame 01 \/ 04/)).toBeInTheDocument();
  });

  it("clicking a frame enlarges it and reports", async () => {
    const cb = vi.fn();
    render(<FilmRollGallery slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Enlarge Gamma" }));
    expect(cb).toHaveBeenCalledWith(2);
    await waitFor(() => expect(screen.getByText(/Frame 03 \/ 04/)).toBeInTheDocument());
  });
});

describe("ProjectFilterGrid", () => {
  it("renders an All chip plus one chip per category", () => {
    render(<ProjectFilterGrid items={projects} />);
    expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Web" })).toBeInTheDocument();
    expect(screen.getByText("Fieldnotes dashboard")).toBeInTheDocument();
  });

  it("filtering shows only matching cards and reports", async () => {
    const cb = vi.fn();
    render(<ProjectFilterGrid items={projects} onFilterChange={cb} />);
    fireEvent.click(screen.getByRole("tab", { name: "Brand" }));
    expect(cb).toHaveBeenCalledWith("Brand");
    await waitFor(() => expect(screen.queryByText("Fieldnotes dashboard")).not.toBeInTheDocument());
    expect(screen.getByText("Klarheit identity")).toBeInTheDocument();
  });

  it("respects an explicit category order and allLabel", () => {
    render(<ProjectFilterGrid items={projects} categories={["Mobile", "Web"]} allLabel="Everything" />);
    const tabs = screen.getAllByRole("tab").map((t) => t.textContent);
    expect(tabs).toEqual(["Everything", "Mobile", "Web"]);
  });
});

describe("SnapStoryGallery", () => {
  it("renders one frame per slide with caption and rail buttons", () => {
    render(<SnapStoryGallery slides={slides} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to Alpha" })).toHaveAttribute("aria-current", "true");
    expect(screen.getAllByRole("button")).toHaveLength(4);
  });

  it("forwards className", () => {
    const { container } = render(<SnapStoryGallery slides={slides} className="my-story" />);
    expect(container.firstChild).toHaveClass("my-story");
  });
});

describe("StickyStepsGallery", () => {
  it("renders the sticky photo, counter and step cards", () => {
    render(<StickyStepsGallery steps={steps} />);
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByText("STEP 1")).toBeInTheDocument();
    expect(screen.getByText("Take the loop")).toBeInTheDocument();
  });

  it("forwards className", () => {
    const { container } = render(<StickyStepsGallery steps={steps} className="my-steps" />);
    expect(container.firstChild).toHaveClass("my-steps");
  });
});
