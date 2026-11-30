import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThumbsCarousel } from "../src/components/thumbs-carousel";
import { VerticalCarousel } from "../src/components/vertical-carousel";
import { ScaleCenterCarousel } from "../src/components/scale-center-carousel";
import { MomentumDragCarousel } from "../src/components/momentum-drag-carousel";
import { QuoteCarousel } from "../src/components/quote-carousel";

const slides = [
  { src: "/a.jpg", alt: "First", title: "Alpha", tag: "One" },
  { src: "/b.jpg", alt: "Second", title: "Beta", tag: "Two" },
  { src: "/c.jpg", alt: "Third", title: "Gamma", tag: "Three" },
];

const quotes = [
  { text: "It just worked.", name: "Maya R.", role: "Engineer" },
  { text: "Shipped in a day.", name: "Jonas K.", role: "Founder" },
];

describe("ThumbsCarousel", () => {
  it("renders viewer and thumbnails", () => {
    render(<ThumbsCarousel slides={slides} />);
    expect(screen.getByAltText("First")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show Gamma" })).toBeInTheDocument();
  });

  it("switches from a thumbnail", () => {
    const onIndexChange = vi.fn();
    render(<ThumbsCarousel slides={slides} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Show Beta" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("forwards ref and merges className", () => {
    const ref = { current: null as HTMLElement | null };
    render(<ThumbsCarousel ref={ref} slides={slides} className="px-2" />);
    expect(ref.current).toHaveClass("px-2");
  });
});

describe("VerticalCarousel", () => {
  it("advances from the rail numbers", () => {
    const onIndexChange = vi.fn();
    render(<VerticalCarousel slides={slides} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to slide 2" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("renders captions", () => {
    render(<VerticalCarousel slides={slides} />);
    expect(screen.getAllByText("Alpha").length).toBeGreaterThan(0);
  });
});

describe("ScaleCenterCarousel", () => {
  it("renders all cards and the hint", () => {
    render(<ScaleCenterCarousel slides={slides} />);
    expect(screen.getByAltText("Second")).toBeInTheDocument();
    expect(screen.getByText(/centred card comes forward/)).toBeInTheDocument();
  });

  it("hides the hint with an empty string", () => {
    render(<ScaleCenterCarousel slides={slides} hint="" />);
    expect(screen.queryByText(/centred card/)).toBeNull();
  });
});

describe("MomentumDragCarousel", () => {
  it("renders the strip with numbered captions", () => {
    render(<MomentumDragCarousel slides={slides} />);
    expect(screen.getByText("03")).toBeInTheDocument();
    expect(screen.getByAltText("Third")).toBeInTheDocument();
  });
});

describe("QuoteCarousel", () => {
  it("renders the first quote with attribution", () => {
    render(<QuoteCarousel quotes={quotes} />);
    expect(screen.getByText("It just worked.")).toBeInTheDocument();
    expect(screen.getByText("Maya R.")).toBeInTheDocument();
  });

  it("rotates with the next button and wraps", () => {
    const onIndexChange = vi.fn();
    render(<QuoteCarousel quotes={quotes} defaultIndex={1} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });
});
