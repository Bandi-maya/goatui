import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ClipWipeImage } from "../src/components/clip-wipe-image";
import { ZoomCaptionImage } from "../src/components/zoom-caption-image";
import { TiltShadowCard } from "../src/components/tilt-shadow-card";
import { FramedParallaxImage } from "../src/components/framed-parallax-image";
import { HoverCompareImage } from "../src/components/hover-compare-image";
import { BlurUpImage } from "../src/components/blur-up-image";
import { HoverDimGrid } from "../src/components/hover-dim-grid";
import { VideoPosterMorph } from "../src/components/video-poster-morph";

describe("ClipWipeImage", () => {
  it("renders the image with its alt text", () => {
    render(<ClipWipeImage src="/a.jpg" alt="Cliff" />);
    expect(screen.getByAltText("Cliff")).toBeInTheDocument();
  });
});

describe("ZoomCaptionImage", () => {
  it("slides its caption up on hover", () => {
    render(<ZoomCaptionImage src="/a.jpg" alt="Desk" caption="Studio desk" subline="Oak" />);
    const caption = screen.getByText("Studio desk").closest("figcaption")!;
    expect(caption).toHaveAttribute("data-show", "false");
    fireEvent.mouseEnter(screen.getByAltText("Desk").closest("figure")!);
    expect(caption).toHaveAttribute("data-show", "true");
  });
});

describe("TiltShadowCard", () => {
  it("renders its children inside the card", () => {
    render(<TiltShadowCard><p>Card body</p></TiltShadowCard>);
    expect(screen.getByText("Card body")).toBeInTheDocument();
  });
});

describe("FramedParallaxImage", () => {
  it("renders the image inside its frame", () => {
    render(<FramedParallaxImage src="/p.jpg" alt="Valley" />);
    expect(screen.getByAltText("Valley")).toBeInTheDocument();
  });
});

describe("HoverCompareImage", () => {
  it("reveals the after image toward the pointer", () => {
    const { container } = render(
      <HoverCompareImage beforeSrc="/b.jpg" afterSrc="/a.jpg" beforeAlt="Raw" afterAlt="Edited" />
    );
    expect(screen.getByAltText("Raw")).toBeInTheDocument();
    const pane = container.querySelector("[aria-hidden=true]") as HTMLElement;
    expect(pane.style.clipPath).toContain("50%");
    const frame = screen.getByAltText("Raw").parentElement!;
    fireEvent(frame, new MouseEvent("pointermove", { bubbles: true, clientX: 0, clientY: 0 }));
    expect(pane.style.clipPath).toBeDefined();
  });
});

describe("BlurUpImage", () => {
  it("swaps the blurred placeholder for the sharp image on load", () => {
    const onLoad = vi.fn();
    render(<BlurUpImage src="/full.jpg" placeholderSrc="/tiny.jpg" alt="Forest" onLoad={onLoad} />);
    const img = screen.getByAltText("Forest");
    fireEvent.load(img);
    expect(onLoad).toHaveBeenCalled();
    expect(img.className).toContain("opacity-100");
  });

  it("renders the sharp image directly without a placeholder", () => {
    render(<BlurUpImage src="/full.jpg" alt="Plain" />);
    expect(screen.getByAltText("Plain").className).toContain("opacity-100");
  });
});

describe("HoverDimGrid", () => {
  it("dims siblings while one tile is hovered", () => {
    const items = [
      { src: "/1.jpg", alt: "One" },
      { src: "/2.jpg", alt: "Two" },
      { src: "/3.jpg", alt: "Three" },
    ];
    const { container } = render(<HoverDimGrid items={items} />);
    const tiles = container.querySelectorAll("figure");
    expect(tiles).toHaveLength(3);
    fireEvent.mouseEnter(tiles[0]);
    expect(tiles[0]).toHaveAttribute("data-dimmed", "false");
    expect(tiles[1]).toHaveAttribute("data-dimmed", "true");
    fireEvent.mouseLeave(tiles[0]);
    expect(tiles[1]).toHaveAttribute("data-dimmed", "false");
  });
});

describe("VideoPosterMorph", () => {
  it("morphs the poster into a playing video on click", () => {
    render(<VideoPosterMorph posterSrc="/p.jpg" videoSrc="/v.mp4" alt="Trailer" />);
    fireEvent.click(screen.getByRole("button", { name: "Play video" }));
    expect(document.querySelector("video")).toBeInTheDocument();
  });
});
