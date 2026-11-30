import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MasonryGallery } from "../src/components/masonry-gallery";
import { LightboxGallery } from "../src/components/lightbox-gallery";
import { BentoGallery } from "../src/components/bento-gallery";
import { AlbumViewer } from "../src/components/album-viewer";
import { BeforeAfterSlider } from "../src/components/before-after-slider";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "three" },
];

describe("MasonryGallery", () => {
  it("renders every photo with captions", () => {
    const { container } = render(<MasonryGallery slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(3);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });
});

describe("LightboxGallery", () => {
  it("opens the lightbox on click and reports it", () => {
    const cb = vi.fn();
    render(<LightboxGallery slides={slides} onOpenChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Open Alpha in lightbox" }));
    expect(cb).toHaveBeenCalledWith(0);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
  });

  it("arrow keys step and Escape closes", async () => {
    render(<LightboxGallery slides={slides} />);
    fireEvent.click(screen.getByRole("button", { name: "Open Alpha in lightbox" }));
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("BentoGallery", () => {
  it("renders cells with span classes", () => {
    const { container } = render(
      <BentoGallery cells={[{ slide: slides[0], className: "col-span-2 row-span-2" }, { slide: slides[1] }]} />
    );
    const figs = container.querySelectorAll("figure");
    expect(figs).toHaveLength(2);
    expect(figs[0].className).toContain("col-span-2");
  });
});

describe("AlbumViewer", () => {
  it("shows the first photo and list", () => {
    render(<AlbumViewer slides={slides} />);
    expect(screen.getByRole("region", { name: "Album viewer" })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("picking a list item updates the pane and reports", () => {
    const cb = vi.fn();
    render(<AlbumViewer slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getAllByRole("button")[1]);
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getAllByRole("button")[1]).toHaveAttribute("aria-current", "true");
  });
});

describe("BeforeAfterSlider", () => {
  it("renders labels and handle at the default position", () => {
    render(<BeforeAfterSlider before={{ src: "b.jpg", alt: "before" }} after={{ src: "a.jpg", alt: "after" }} />);
    expect(screen.getByText("Before")).toBeInTheDocument();
    expect(screen.getByText("After")).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Comparison handle, use arrow keys" })).toHaveAttribute("aria-valuenow", "50");
  });

  it("arrow keys nudge the seam and report 0-1 values", () => {
    const cb = vi.fn();
    render(<BeforeAfterSlider before={{ src: "b.jpg", alt: "b" }} after={{ src: "a.jpg", alt: "a" }} onValueChange={cb} />);
    const handle = screen.getByRole("slider", { name: "Comparison handle, use arrow keys" });
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(cb).toHaveBeenCalledWith(0.55);
    expect(handle).toHaveAttribute("aria-valuenow", "55");
  });
});
