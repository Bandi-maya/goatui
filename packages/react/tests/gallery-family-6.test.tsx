import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LensMagnifierGallery } from "../src/components/lens-magnifier-gallery";
import { StickyStackGallery } from "../src/components/sticky-stack-gallery";
import { CategoryHoverGallery } from "../src/components/category-hover-gallery";
import { RadialOrbitGallery } from "../src/components/radial-orbit-gallery";
import { ScrollLinkedGallery } from "../src/components/scroll-linked-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "two" },
  { src: "d.jpg", alt: "Delta", title: "Delta", tag: "three" },
];

describe("LensMagnifierGallery", () => {
  it("renders the subject and a thumb per slide", () => {
    render(<LensMagnifierGallery slides={slides} />);
    expect(screen.getByAltText("Alpha")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(4);
  });

  it("clicking a thumb swaps the subject", () => {
    render(<LensMagnifierGallery slides={slides} />);
    fireEvent.click(screen.getByRole("button", { name: "Show Beta" }));
    expect(screen.getByAltText("Beta")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show Beta" })).toHaveAttribute("aria-pressed", "true");
  });

  it("forwards className and shows the hint", () => {
    const { container } = render(<LensMagnifierGallery slides={slides} className="my-lens" />);
    expect(container.firstChild).toHaveClass("my-lens");
    expect(screen.getByText(/tracks the pointer/)).toBeInTheDocument();
  });
});

describe("StickyStackGallery", () => {
  it("renders one card per slide with counters", () => {
    render(<StickyStackGallery slides={slides} />);
    const counter = (text: string) => (_: string | null, el: Element | null) => el?.textContent === text;
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText(counter("one · 01/04"))).toBeInTheDocument();
    expect(screen.getByText(counter("three · 04/04"))).toBeInTheDocument();
  });

  it("renders the heading and hint", () => {
    render(<StickyStackGallery slides={slides} heading="Stack em" hint="scroll it" />);
    expect(screen.getByText("Stack em")).toBeInTheDocument();
    expect(screen.getByText("scroll it")).toBeInTheDocument();
  });
});

describe("CategoryHoverGallery", () => {
  it("builds a category per tag with counts", () => {
    render(<CategoryHoverGallery slides={slides} />);
    expect(screen.getByRole("button", { name: /one/ })).toHaveTextContent("1 shot");
    expect(screen.getByRole("button", { name: /two/ })).toHaveTextContent("2 shots");
    expect(screen.getByAltText("Alpha")).toBeInTheDocument();
  });

  it("hovering a category swaps the hero and reports", async () => {
    const cb = vi.fn();
    render(<CategoryHoverGallery slides={slides} onCategoryChange={cb} />);
    fireEvent.mouseEnter(screen.getByRole("button", { name: /three/ }));
    expect(cb).toHaveBeenCalledWith("three");
    await waitFor(() => expect(screen.getByAltText("Delta")).toBeInTheDocument());
  });

  it("respects an explicit category order", () => {
    render(<CategoryHoverGallery slides={slides} categories={["three", "one"]} />);
    const btns = screen.getAllByRole("button");
    expect(btns[0]).toHaveTextContent("three");
    expect(btns[1]).toHaveTextContent("one");
  });
});

describe("RadialOrbitGallery", () => {
  it("renders one orbit photo per slide and the hub", () => {
    render(<RadialOrbitGallery slides={slides} />);
    expect(screen.getByAltText("Delta")).toBeInTheDocument();
    expect(screen.getByText("4 shots")).toBeInTheDocument();
    expect(screen.getByText("orbit")).toBeInTheDocument();
  });

  it("accepts custom hub lines", () => {
    render(<RadialOrbitGallery slides={slides} hub={{ title: "96", subtitle: "pieces" }} />);
    expect(screen.getByText("96")).toBeInTheDocument();
    expect(screen.getByText("pieces")).toBeInTheDocument();
  });
});

describe("ScrollLinkedGallery", () => {
  it("renders the feature with caption and dot rail", () => {
    render(<ScrollLinkedGallery slides={slides} />);
    expect(screen.getByAltText("Alpha")).toBeInTheDocument();
    expect(screen.getByText(/01\/04/)).toBeInTheDocument();
  });

  it("forwards className and merges it", () => {
    const { container } = render(<ScrollLinkedGallery slides={slides} className="my-scroll" />);
    expect(container.firstChild).toHaveClass("my-scroll");
  });
});
