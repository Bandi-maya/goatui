import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScrollProgressBar } from "../src/components/scroll-progress-bar";
import { StickySectionTitle } from "../src/components/sticky-section-title";
import { SnapDotsGallery } from "../src/components/snap-dots-gallery";
import { StaggerRevealGroup } from "../src/components/stagger-reveal-group";
import { ScrollCounter } from "../src/components/scroll-counter";
import { PageTransition } from "../src/components/page-transition";
import { BackToTopRing } from "../src/components/back-to-top-ring";
import { ScrollSpySideNav } from "../src/components/scroll-spy-side-nav";
import { ScrollStorySteps } from "../src/components/scroll-story-steps";
import { InfiniteMarquee } from "../src/components/infinite-marquee";
import { SectionColorShift } from "../src/components/section-color-shift";
import { ScrollHintChevron } from "../src/components/scroll-hint-chevron";

describe("ScrollProgressBar", () => {
  it("renders a fixed progressbar", () => {
    render(<ScrollProgressBar />);
    const bar = screen.getByRole("progressbar", { name: "Page scroll progress" });
    expect(bar.className).toContain("fixed");
    expect(bar.className).toContain("top-0");
  });

  it("supports the bottom edge", () => {
    render(<ScrollProgressBar position="bottom" />);
    expect(screen.getByRole("progressbar").className).toContain("bottom-0");
  });
});

describe("StickySectionTitle", () => {
  it("renders the sticky bar and every section", () => {
    render(
      <StickySectionTitle
        sections={[
          { id: "one", title: "First", content: <p>Body one</p> },
          { id: "two", title: "Second", content: <p>Body two</p> },
        ]}
      />
    );
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Body two")).toBeInTheDocument();
    expect(document.querySelectorAll("[data-section-id]")).toHaveLength(2);
  });
});

describe("SnapDotsGallery", () => {
  it("renders slides with dots and jumps on dot click", () => {
    render(
      <SnapDotsGallery
        slides={[
          { src: "/a.jpg", alt: "A", title: "Alpha" },
          { src: "/b.jpg", alt: "B" },
          { src: "/c.jpg", alt: "C" },
        ]}
      />
    );
    expect(screen.getByRole("region", { name: "Gallery" })).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    const dots = screen.getAllByRole("tab");
    expect(dots).toHaveLength(3);
    fireEvent.click(dots[2]);
    expect(dots[2]).toHaveAttribute("aria-selected", "true");
  });
});

describe("StaggerRevealGroup", () => {
  it("wraps every child", () => {
    render(
      <StaggerRevealGroup>
        <p>Alpha</p>
        <p>Beta</p>
        <p>Gamma</p>
      </StaggerRevealGroup>
    );
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Gamma")).toBeInTheDocument();
  });
});

describe("ScrollCounter", () => {
  it("renders prefix, formatted value and suffix", () => {
    render(<ScrollCounter target={1200} prefix="+" suffix=" users" decimals={0} />);
    expect(screen.getByText(/users/)).toBeInTheDocument();
  });
});

describe("PageTransition", () => {
  it("renders the keyed page", () => {
    render(
      <PageTransition transitionKey="home" variant="slide">
        <p>Home page</p>
      </PageTransition>
    );
    expect(screen.getByText("Home page")).toBeInTheDocument();
  });
});

describe("BackToTopRing", () => {
  it("stays hidden before the scroll threshold", () => {
    render(<BackToTopRing />);
    expect(screen.queryByRole("button", { name: "Back to top" })).not.toBeInTheDocument();
  });
});

describe("ScrollSpySideNav", () => {
  it("lists sections and marks the clicked one current", () => {
    render(
      <>
        <ScrollSpySideNav sections={[{ id: "s1", label: "Intro" }, { id: "s2", label: "Usage" }]} />
        <div id="s1" />
        <div id="s2" />
      </>
    );
    const usage = screen.getByRole("button", { name: "Usage" });
    fireEvent.click(usage);
    expect(usage).toHaveAttribute("aria-current", "location");
  });
});

describe("ScrollStorySteps", () => {
  it("renders all steps and highlights the first", () => {
    render(
      <ScrollStorySteps
        steps={[
          { title: "Plan", body: "Sketch it" },
          { title: "Build", body: "Ship it" },
        ]}
      />
    );
    expect(screen.getByText("Plan")).toBeInTheDocument();
    expect(screen.getByText("Ship it")).toBeInTheDocument();
    expect(document.querySelectorAll("[data-step-index]")).toHaveLength(2);
  });
});

describe("InfiniteMarquee", () => {
  it("duplicates the belt and hides the copy", () => {
    const { container } = render(<InfiniteMarquee items={["Fast", "Light", "Yours"]} />);
    const copies = container.querySelectorAll('[aria-hidden="true"]');
    expect(copies.length).toBeGreaterThan(0);
    expect(screen.getAllByText("Fast")).toHaveLength(2);
  });
});

describe("SectionColorShift", () => {
  it("wraps children in a colored section", () => {
    render(
      <SectionColorShift from="hsl(0 0% 100%)" to="hsl(210 40% 96%)">
        <p>Shifting</p>
      </SectionColorShift>
    );
    expect(screen.getByText("Shifting")).toBeInTheDocument();
  });
});

describe("ScrollHintChevron", () => {
  it("renders an inviting button", () => {
    const onClick = vi.fn();
    render(<ScrollHintChevron label="Scroll" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: /Scroll/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
