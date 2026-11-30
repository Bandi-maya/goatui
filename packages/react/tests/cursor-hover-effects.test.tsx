import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { TiltGlareCard } from "../src/components/tilt-glare-card";
import { PointerTrailDots } from "../src/components/pointer-trail-dots";
import { MagneticDock } from "../src/components/magnetic-dock";
import { HoverRevealImage } from "../src/components/hover-reveal-image";
import { RippleSurface } from "../src/components/ripple-surface";
import { PointerParallax } from "../src/components/pointer-parallax";
import { HoverUnderlineLink } from "../src/components/hover-underline-link";
import { ImageZoomLens } from "../src/components/image-zoom-lens";
import { CursorRing } from "../src/components/cursor-ring";
import { HoverScramble } from "../src/components/hover-scramble";
import { CardStackFan } from "../src/components/card-stack-fan";

describe("TiltGlareCard", () => {
  it("renders children inside a perspective frame", () => {
    render(<TiltGlareCard>Tilt me</TiltGlareCard>);
    expect(screen.getByText("Tilt me")).toBeInTheDocument();
  });
});

describe("PointerTrailDots", () => {
  it("leaves dots along the pointer path", () => {
    render(<PointerTrailDots />);
    const area = screen.getByText("Sweep your pointer across this area").parentElement as HTMLElement;
    fireEvent(area, new MouseEvent("pointermove", { bubbles: true, clientX: 20, clientY: 30 }));
    fireEvent(area, new MouseEvent("pointermove", { bubbles: true, clientX: 40, clientY: 50 }));
    expect(area.querySelectorAll("span[aria-hidden]")).toHaveLength(2);
  });
});

describe("MagneticDock", () => {
  it("renders every item and runs its action", () => {
    const onSelect = vi.fn();
    render(<MagneticDock items={[{ label: "Mail", onSelect }, { label: "Files" }]} />);
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mail" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});

describe("HoverRevealImage", () => {
  it("shows the row preview while pointed at", () => {
    render(
      <HoverRevealImage
        items={[
          { label: "Atlas", meta: "Dashboard", src: "/a.png" },
          { label: "Northwind", src: "/b.png" },
        ]}
      />
    );
    fireEvent.pointerEnter(screen.getByRole("button", { name: /Atlas/ }));
    expect(document.querySelector("img[src='/a.png']")).toBeInTheDocument();
  });

  it("supports tap-to-pin on touch", () => {
    const onSelect = vi.fn();
    render(<HoverRevealImage items={[{ label: "Atlas", src: "/a.png", onSelect }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Atlas" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(document.querySelector("img[src='/a.png']")).toBeInTheDocument();
  });
});

describe("RippleSurface", () => {
  it("spawns a ripple at the press point and clears it", () => {
    vi.useFakeTimers();
    render(<RippleSurface duration={500}>Surface</RippleSurface>);
    const surface = screen.getByText("Surface") as HTMLElement;
    fireEvent.pointerDown(surface, { clientX: 10, clientY: 10 });
    expect(surface.querySelectorAll("span[aria-hidden]")).toHaveLength(1);
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(surface.querySelectorAll("span[aria-hidden]")).toHaveLength(0);
    vi.useRealTimers();
  });
});

describe("PointerParallax", () => {
  it("renders all layers", () => {
    render(
      <PointerParallax
        layers={[{ depth: 0, children: <span>Base</span> }, { depth: 1, children: <span>Float</span> }]}
      />
    );
    expect(screen.getByText("Base")).toBeInTheDocument();
    expect(screen.getByText("Float")).toBeInTheDocument();
  });
});

describe("HoverUnderlineLink", () => {
  it("renders a link with its underline layer", () => {
    render(<HoverUnderlineLink href="/docs" variant="center">Read the docs</HoverUnderlineLink>);
    const link = screen.getByRole("link", { name: "Read the docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link.querySelector("span[aria-hidden]")).toBeInTheDocument();
  });
});

describe("ImageZoomLens", () => {
  it("shows a lens while the pointer is over the image", () => {
    const { container } = render(<ImageZoomLens src="/photo.jpg" alt="Sample" />);
    const frame = container.firstChild as HTMLElement;
    vi.spyOn(frame, "getBoundingClientRect").mockReturnValue({
      left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}),
    } as DOMRect);
    fireEvent(frame, new MouseEvent("pointermove", { bubbles: true, clientX: 30, clientY: 40 }));
    expect(frame.querySelector("div[aria-hidden]")).toBeInTheDocument();
    fireEvent.pointerLeave(frame);
    expect(frame.querySelector("div[aria-hidden]")).not.toBeInTheDocument();
  });
});

describe("CursorRing", () => {
  it("renders nothing without a fine-pointer match", () => {
    const { container } = render(<CursorRing />);
    expect(container.firstChild).toBeNull();
  });
});

describe("HoverScramble", () => {
  it("keeps its accessible label and settles back to the text", () => {
    vi.useFakeTimers();
    render(<HoverScramble text="SCRAMBLE" speed={30} />);
    const el = screen.getByLabelText("SCRAMBLE");
    fireEvent.pointerEnter(el);
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(el.textContent).toBe("SCRAMBLE");
    vi.useRealTimers();
  });
});

describe("CardStackFan", () => {
  it("fans on pointer entry and toggles on tap", () => {
    render(<CardStackFan cards={[<span key="1">One</span>, <span key="2">Two</span>, <span key="3">Three</span>]} />);
    const stack = screen.getByRole("button", { name: "Card stack" });
    fireEvent.pointerEnter(stack);
    expect(stack).toHaveAttribute("aria-pressed", "true");
    fireEvent.pointerLeave(stack);
    expect(stack).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(stack);
    expect(stack).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Two")).toBeInTheDocument();
  });
});
