import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PolaroidScatter } from "../src/components/polaroid-scatter";
import { TiltGallery } from "../src/components/tilt-gallery";
import { CursorRevealGallery } from "../src/components/cursor-reveal-gallery";
import { JustifiedGallery } from "../src/components/justified-gallery";
import { HoverZoomGallery } from "../src/components/hover-zoom-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "three" },
];

describe("PolaroidScatter", () => {
  it("renders each polaroid at its spot", () => {
    const { container } = render(<PolaroidScatter slides={slides} />);
    const figs = container.querySelectorAll("figure");
    expect(figs).toHaveLength(3);
    expect((figs[0] as HTMLElement).style.left).toBe("-6%");
    expect(screen.getByText("Drag them around")).toBeInTheDocument();
  });

  it("touching a polaroid brings it to the front", () => {
    const { container } = render(<PolaroidScatter slides={slides} />);
    const figs = container.querySelectorAll("figure");
    fireEvent.pointerDown(figs[0]);
    expect((figs[0] as HTMLElement).style.zIndex).toBe("3");
  });
});

describe("TiltGallery", () => {
  it("renders tilting cards with tags", () => {
    const { container } = render(<TiltGallery slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(3);
    expect(screen.getByText("one")).toBeInTheDocument();
  });
});

describe("CursorRevealGallery", () => {
  it("renders rows and reveals on click (touch path)", () => {
    render(<CursorRevealGallery slides={slides} />);
    fireEvent.click(screen.getByText("Beta"));
    const imgs = screen.getAllByRole("img", { name: "Beta" });
    expect(imgs.length).toBeGreaterThanOrEqual(1);
  });

  it("focus marks the row active", () => {
    render(<CursorRevealGallery slides={slides} />);
    const btn = screen.getByText("Gamma").closest("button")!;
    fireEvent.focus(btn);
    expect(btn.querySelector("svg")).toBeInTheDocument();
  });
});

describe("JustifiedGallery", () => {
  it("renders rows with flex weights", () => {
    const { container } = render(
      <JustifiedGallery
        rows={[
          { items: [{ slide: slides[0], flex: 16 }, { slide: slides[1], flex: 10 }] },
          { heightClassName: "h-28", items: [{ slide: slides[2], flex: 12 }] },
        ]}
      />
    );
    const figs = container.querySelectorAll("figure");
    expect(figs).toHaveLength(3);
    expect((figs[0] as HTMLElement).style.flexGrow).toBe("16");
  });
});

describe("HoverZoomGallery", () => {
  it("renders tiles with view buttons", () => {
    render(<HoverZoomGallery slides={slides} />);
    expect(screen.getByRole("button", { name: "View Alpha" })).toBeInTheDocument();
    expect(screen.getByText("Hover or focus a tile - the caption slides up.")).toBeInTheDocument();
  });

  it("activating a tile reports its index", () => {
    const cb = vi.fn();
    render(<HoverZoomGallery slides={slides} onSelectItem={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "View Gamma" }));
    expect(cb).toHaveBeenCalledWith(2);
  });
});
