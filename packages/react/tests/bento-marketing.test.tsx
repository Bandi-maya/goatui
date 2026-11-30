// jsdom lacks IntersectionObserver; framer-motion's in-view animations need it.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
(globalThis as Record<string, unknown>).IntersectionObserver ??= IntersectionObserverStub;

import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BentoFeatures } from "../src/components/bento-features";
import { BentoStats } from "../src/components/bento-stats";
import { BentoMedia } from "../src/components/bento-media";
import { BentoSpotlight } from "../src/components/bento-spotlight";
import { BentoExpand } from "../src/components/bento-expand";
import { BentoDashboard } from "../src/components/bento-dashboard";
import { BentoSocial } from "../src/components/bento-social";
import { BentoPricing } from "../src/components/bento-pricing";
import { BentoTestimonials } from "../src/components/bento-testimonials";
import { BentoTimeline } from "../src/components/bento-timeline";
import { BentoCountUp } from "../src/components/bento-count-up";
import { BentoFAQ } from "../src/components/bento-faq";

describe("BentoFeatures", () => {
  it("renders default tiles and merges className", () => {
    render(<BentoFeatures className="my-x" />);
    const region = screen.getByRole("region", { name: "Feature bento" });
    expect(region).toBeInTheDocument();
    expect(region).toHaveClass("my-x", "max-w-3xl");
  });
  it("renders custom features", () => {
    render(<BentoFeatures features={[{ title: "Alpha tile", text: "Alpha text" }]} />);
    expect(screen.getByText("Alpha tile")).toBeInTheDocument();
    expect(screen.getByText("Alpha text")).toBeInTheDocument();
  });
  it("forwards the ref to the section", () => {
    const ref = createRef<HTMLElement>();
    render(<BentoFeatures ref={ref} />);
    expect(ref.current?.tagName).toBe("SECTION");
  });
});

describe("BentoStats", () => {
  it("renders custom stats", () => {
    render(<BentoStats stats={[{ label: "Beta users", value: "9,001", delta: "+3%" }]} />);
    expect(screen.getByRole("region", { name: "Stats bento" })).toBeInTheDocument();
    expect(screen.getByText("Beta users")).toBeInTheDocument();
    expect(screen.getByText("9,001")).toBeInTheDocument();
    expect(screen.getByText("+3%")).toBeInTheDocument();
  });
});

describe("BentoMedia", () => {
  it("renders custom image and card items", () => {
    render(
      <BentoMedia
        items={[
          { kind: "image", src: "https://example.com/x.jpg", alt: "Sample alt" },
          { kind: "card", value: "98%", text: "Coverage" },
        ]}
      />
    );
    expect(screen.getByRole("region", { name: "Media bento" })).toBeInTheDocument();
    expect(screen.getByAltText("Sample alt")).toBeInTheDocument();
    expect(screen.getByText("Coverage")).toBeInTheDocument();
  });
});

describe("BentoSpotlight", () => {
  it("renders custom items", () => {
    render(<BentoSpotlight items={[{ title: "Spot title", text: "Spot text" }]} />);
    expect(screen.getByRole("region", { name: "Spotlight bento" })).toBeInTheDocument();
    expect(screen.getByText("Spot title")).toBeInTheDocument();
  });
});

describe("BentoExpand", () => {
  it("reveals the long body on click", async () => {
    const user = userEvent.setup();
    render(<BentoExpand items={[{ title: "T1", text: "short", more: "longer body text" }]} />);
    expect(screen.queryByText("longer body text")).not.toBeInTheDocument();
    await user.click(screen.getByText("T1"));
    expect(await screen.findByText("longer body text")).toBeInTheDocument();
  });
  it("supports controlled open state", () => {
    render(<BentoExpand open={0} items={[{ title: "T1", text: "s", more: "open body" }]} />);
    expect(screen.getByText("open body")).toBeInTheDocument();
  });
});

describe("BentoDashboard", () => {
  it("renders with defaults and custom chart label", () => {
    render(<BentoDashboard chartLabel="Custom chart" />);
    expect(screen.getByRole("region", { name: "Dashboard bento" })).toBeInTheDocument();
    expect(screen.getByText("Custom chart")).toBeInTheDocument();
  });
});

describe("BentoSocial", () => {
  it("renders custom quote", () => {
    render(<BentoSocial quote="Custom quote body" quoteAuthor="Jane" />);
    expect(screen.getByRole("region", { name: "Social proof bento" })).toBeInTheDocument();
    expect(screen.getByText(/Custom quote body/)).toBeInTheDocument();
    expect(screen.getByText(/Jane/)).toBeInTheDocument();
  });
});

describe("BentoPricing", () => {
  it("renders plans and toggles billing", async () => {
    const user = userEvent.setup();
    render(
      <BentoPricing
        plans={[{ name: "Solo", monthly: 10, yearly: 100, blurb: "one", points: ["a"] }]}
        currency="$"
      />
    );
    expect(screen.getByRole("region", { name: "Pricing bento" })).toBeInTheDocument();
    expect(screen.getByText("$10")).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: "Bill yearly" }));
    expect(screen.getByText("$100")).toBeInTheDocument();
  });
});

describe("BentoTestimonials", () => {
  it("renders custom testimonial list", () => {
    render(<BentoTestimonials testimonials={[{ name: "Ravi", text: "Loved it" }]} />);
    expect(screen.getByRole("region", { name: "Testimonials bento" })).toBeInTheDocument();
    expect(screen.getByText("Loved it")).toBeInTheDocument();
    expect(screen.getByText(/Ravi/)).toBeInTheDocument();
  });
});

describe("BentoTimeline", () => {
  it("renders custom lanes", () => {
    render(<BentoTimeline lanes={[{ title: "Lane A", items: ["Step one"] }]} />);
    expect(screen.getByRole("region", { name: "Timeline bento" })).toBeInTheDocument();
    expect(screen.getByText("Lane A")).toBeInTheDocument();
    expect(screen.getByText("Step one")).toBeInTheDocument();
  });
});

describe("BentoCountUp", () => {
  it("renders custom stat labels", () => {
    render(<BentoCountUp stats={[{ label: "Downloads", value: 1200, suffix: "+" }]} />);
    expect(screen.getByRole("region", { name: "Live stats bento" })).toBeInTheDocument();
    expect(screen.getByText("Downloads")).toBeInTheDocument();
  });
});

describe("BentoFAQ", () => {
  it("opens an answer on click", async () => {
    const user = userEvent.setup();
    render(<BentoFAQ faqs={[{ question: "Q one?", answer: "A one." }]} />);
    expect(screen.getByRole("region", { name: "FAQ bento" })).toBeInTheDocument();
    await user.click(screen.getByText("Q one?"));
    expect(await screen.findByText("A one.")).toBeInTheDocument();
  });
  it("forwards the ref", () => {
    const ref = createRef<HTMLElement>();
    render(<BentoFAQ ref={ref} />);
    expect(ref.current?.tagName).toBe("SECTION");
  });
});
