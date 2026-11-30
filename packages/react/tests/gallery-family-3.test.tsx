import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScrollStripGallery } from "../src/components/scroll-strip-gallery";
import { PanoramaViewer } from "../src/components/panorama-viewer";
import { GridMorphGallery } from "../src/components/grid-morph-gallery";
import { FilmstripGallery } from "../src/components/filmstrip-gallery";
import { DepthOfFieldGallery } from "../src/components/depth-of-field-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "three" },
  { src: "d.jpg", alt: "Delta", title: "Delta", tag: "four" },
];

describe("ScrollStripGallery", () => {
  it("renders numbered snap cards and controls", () => {
    const { container } = render(<ScrollStripGallery slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(4);
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Scroll back" })).toBeInTheDocument();
  });
});

describe("PanoramaViewer", () => {
  it("renders the wide image and pan controls", () => {
    render(<PanoramaViewer image={{ src: "pano.jpg", alt: "Ridge line" }} />);
    expect(screen.getByRole("img", { name: "Ridge line" })).toBeInTheDocument();
    expect(screen.getByText("Drag to pan")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pan right" }));
  });
});

describe("GridMorphGallery", () => {
  it("renders tiles and the column switcher", () => {
    render(<GridMorphGallery slides={slides} />);
    expect(screen.getByText("3-up grid")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2 columns" })).toHaveAttribute("aria-pressed", "false");
  });

  it("switching columns reports the count", () => {
    const cb = vi.fn();
    render(<GridMorphGallery slides={slides} onColumnsChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "4 columns" }));
    expect(cb).toHaveBeenCalledWith(4);
    expect(screen.getByText("4-up grid")).toBeInTheDocument();
  });
});

describe("FilmstripGallery", () => {
  it("renders the main image, counter and thumbs", () => {
    render(<FilmstripGallery slides={slides} />);
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show Beta" })).toBeInTheDocument();
  });

  it("picking a thumb switches the main image", () => {
    const cb = vi.fn();
    render(<FilmstripGallery slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Show Gamma" }));
    expect(cb).toHaveBeenCalledWith(2);
    expect(screen.getByText("3 / 4")).toBeInTheDocument();
  });

  it("chevrons step and clamp", () => {
    const cb = vi.fn();
    render(<FilmstripGallery slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(cb).not.toHaveBeenCalled();
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
  });
});

describe("DepthOfFieldGallery", () => {
  it("renders the strip with the default focus", () => {
    const { container } = render(<DepthOfFieldGallery slides={slides} defaultIndex={1} />);
    expect(container.querySelectorAll("figure")).toHaveLength(4);
    const imgs = container.querySelectorAll("img");
    expect(imgs[1].className).toContain("scale-100");
    expect(imgs[0].className).toContain("blur-[3px]");
  });
});
